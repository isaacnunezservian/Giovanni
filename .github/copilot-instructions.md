# Giovanini Menu Admin - AI Agent Instructions

## Project Overview

This is a **Firebase-based digital menu administration system** for Heladerías Giovanini (ice cream parlor/cafe). It's a vanilla JavaScript SPA that manages menu items across 6 fixed categories, deployed to Firebase Hosting.

**Stack**: Firebase (Firestore, Auth, Hosting), Vanilla HTML/CSS/JS (no frameworks), Firebase Admin SDK for initialization.

**Key Project ID**: `digital-menu-4e904`

## Architecture

### Three-Part System
1. **Admin Panel** (`admin/`) - Frontend SPA for CRUD operations on menu items
2. **Initialization Script** (`firestore-init-data.js`) - Node.js script that seeds Firestore with 50+ menu items and creates admin user
3. **Firebase Backend** - Firestore collections (one per category), Authentication for admin access

### Critical Files
- `admin/script.js` - All frontend logic: auth, Firestore CRUD, inline editing (prices & category order), modals
- `admin/firebase-config.js` - Firebase Web SDK initialization (apiKey/appId hardcoded)
- `firestore-init-data.js` - Data seeding script using Admin SDK (creates `_categoriesMeta` and item collections)
- `serviceAccountKey.json` - Service account credentials (gitignored, required for init script)

### Data Model

**Firestore Structure**: 
- **Item Collections**: 19 top-level collections (NOT subcollections), one per category:
  - Original 6: `promociones-especiales`, `combos`, `sandwiches`, `avocado-toast`, `ensaladas-saludable`, `brunch-para-compartir`
  - Cafetería (13 new): `cafeteria-cafe-de-especialidad`, `cafeteria-nuevos-ingresos`, `cafeteria-cafe-especial`, `pasteleria`, `tortas`, `alfajores`, `sundaes`, `jugos-naturales`, `batidos`, `licuados`, `bebidas-sin-alcohol`, `cervezas`, `latas`
- **Category Metadata Collection**: `_categoriesMeta` stores category ordering and display info

**Item Schema**:
```javascript
{
  nombre: string,        // Required
  descripcion: string,   // Optional
  precio: number,        // Required (integer, no decimals)
  orden: number         // For sorting within category, sequential
}
```

**Category Metadata Schema** (`_categoriesMeta` collection):
```javascript
{
  id: string,           // Collection ID (e.g., "promociones-especiales")
  displayName: string,  // Human-readable name (e.g., "Promociones Especiales")
  icon: string,         // Emoji (e.g., "🎉")
  order: number         // Sort order for category display (editable by admin)
}
```

**Category Management**:
- Categories are defined in `firestore-init-data.js` in the `categoryDefinitions` array
- The `order` field in `_categoriesMeta` is the ONLY editable field from the admin panel
- Adding/removing categories requires updating `categoryDefinitions` and re-running init script
- Category `displayName` and `icon` are read-only from the admin UI

## Key Workflows

### Initial Setup
```bash
npm install                    # Install firebase-admin
npm run init-data              # Creates admin@admin.com:123456 + loads 50 items
firebase login                 # Authenticate Firebase CLI
firebase deploy                # Deploy to hosting
```

**Critical**: `serviceAccountKey.json` must exist in project root before running `init-data`. Download from Firebase Console → Project Settings → Service Accounts → Generate new private key.

### Development
- **No build step** - Pure vanilla JS, edit and refresh
- **Testing**: Open `admin/index.html` in browser with Firebase emulator OR deploy to test against live Firestore
- **Firebase SDK loaded via CDN**: Version 10.7.1 hardcoded in imports

### Deployment
```bash
firebase deploy --only hosting  # Deploy just the admin panel
firebase deploy --only firestore:rules  # Deploy security rules
```

**Hosting config** (`firebase.json`): Serves `admin/` directory as public, SPA rewrites to `index.html`.

## Code Conventions

### Category Order Editing Pattern
Categories have an editable `order` field that determines their display sequence:
1. Click on the order number displayed next to each category title
2. Element is replaced with `<input class="category-order-edit">`
3. On blur or Enter key, `updateDoc()` saves to `_categoriesMeta` collection
4. On success, entire menu reloads to reflect new category ordering

**Implementation**: See `enableCategoryOrderEdit()` function - uses same element swapping pattern as price editing.

### Inline Price Editing Pattern
The app uses a **click-to-edit** UX for prices:
1. Click on `.item-precio-display` element
2. Element is replaced with `<input class="item-precio-edit">`
3. On blur or Enter key, `updateDoc()` saves to Firestore
4. On success, input is replaced back with updated display element

**Implementation**: See `enablePriceEdit()` function - uses element swapping, not show/hide.

### Modal Pattern
`#addItemModal` for adding items to categories:
- Opened by clicking `.btn-add-item` (one per category)
- `currentCategoryId` global variable stores target category
- Form submission calls `addDoc()` with auto-incremented `orden` field

### Toast Notifications
All success/error feedback uses custom toast system (`showToast()`), not native alerts except for delete confirmations.

### Firebase Client Usage
```javascript
// Auth
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from "firebase-auth.js"

// Firestore
import { collection, getDocs, updateDoc, addDoc, deleteDoc, query, orderBy } from "firebase-firestore.js"
```

**Always query with `orderBy()`**:
- Items within categories: `orderBy('orden')` 
- Categories: `orderBy('order')` from `_categoriesMeta` collection

## Integration Points

### Next.js Integration
The menu data is consumed by a separate Next.js website (`giovanini-web`). See `INTEGRACION-NEXTJS.md` for full guide.

**Key Pattern**: Next.js uses Firebase Web SDK (NOT Admin SDK) to read Firestore collections directly with same collection IDs. Uses ISR (Incremental Static Regeneration) with `revalidate: 60` for caching.

**Security Model**: Firestore rules allow public read (`allow read: if true`), write is open too for simplicity. This is acceptable for a restaurant menu with non-sensitive data.

## Authentication

**Single Admin User**:
- Email: `admin@admin.com` (NOT `admin@giovanini.com` as docs suggest - check init script)
- Password: `123456`
- Created by `firestore-init-data.js` via Firebase Admin SDK

**Auth Flow**:
1. `onAuthStateChanged()` observer determines which screen to show
2. Login form calls `signInWithEmailAndPassword()`
3. Logout button calls `signOut()`
4. No role-based access control or multiple users

## Common Pitfalls

1. **Category Name Mismatch**: Category display names (e.g., "Promociones Especiales") must match collection IDs after normalization. The normalization logic removes accents, converts to lowercase, replaces spaces with hyphens.

2. **Missing serviceAccountKey.json**: Init script WILL fail without this file. It's gitignored by design.

3. **Hardcoded Firebase Config**: The `admin/firebase-config.js` contains actual API keys and App ID. These are safe to expose (public credentials), but must match the project.

4. **No TypeScript**: This is pure JavaScript. No type checking, no compilation.

5. **Fixed Categories**: Don't try to add categories via the UI - they must be added to the `categoryDefinitions` array in `firestore-init-data.js` AND data must be loaded to Firestore by re-running the init script.

6. **Orden Field**: When adding items, always query existing items to find max `orden` value and increment. Missing `orden` breaks sorting.

7. **Category Order Field**: The `order` field in `_categoriesMeta` is the ONLY editable category field. Changing `displayName` or `icon` requires updating `categoryDefinitions` and re-running init script.

## Testing Strategy

- **Manual only** - No automated tests
- **Test in Production**: Small project, changes tested via Firebase Hosting preview
- **Data Recovery**: If Firestore data is corrupted, re-run `npm run init-data` (WARNING: This re-creates admin user but may duplicate menu items if run multiple times)

## Styling

Uses CSS custom properties in `admin/style.css`:
```css
--color-primary: #DC2626;      /* Giovanini red */
--color-secondary: #FFC1C1;    /* Pink cream */
--color-cream: #FFF8E1;        /* Vanilla */
--color-chocolate: #5D4037;    
--color-mint: #A5D6A7;         
--color-lemon: #FFF59D;        
```

**Fonts**: Google Fonts - Fredoka (headings), Quicksand (body).

## When Making Changes

### Adding a New Field to Items
1. Update item schema in `firestore-init-data.js` data objects
2. Update rendering in `renderItem()` function in `script.js`
3. Update `addItemForm` in `index.html` if user-editable
4. Re-run `npm run init-data` OR manually update existing items via Firebase Console

### Changing Admin Credentials
Use Firebase Console → Authentication to update password, OR edit `firestore-init-data.js` and re-run (this recreates the user).

### Modifying Categories
1. Update `categoryDefinitions` array in `firestore-init-data.js` with new `id`, `displayName`, `icon`, `order`
2. Update `menuData` object keys in `firestore-init-data.js`
3. Update `CATEGORY_NAMES` and `CATEGORY_EMOJIS` in Next.js integration (`lib/firebaseClient.js`)
4. Re-run `npm run init-data`

**Note**: Category order can be changed from the admin panel without re-running the init script.

### Security Hardening
If needed, update `firestore.rules` to require authentication for writes:
```javascript
// For item collections
allow write: if request.auth != null;

// For _categoriesMeta (already restricted)
allow update: if request.auth != null && 
                 request.resource.data.keys().hasOnly(['id', 'displayName', 'icon', 'order']) &&
                 request.resource.data.id == resource.data.id &&
                 request.resource.data.displayName == resource.data.displayName &&
                 request.resource.data.icon == resource.data.icon;
```
Then deploy: `firebase deploy --only firestore:rules`

## External Dependencies

- **Firebase Admin SDK** (`firebase-admin` npm package) - Server-side only
- **Firebase Web SDK** (v10.7.1) - Loaded via CDN in browser
- **Firebase CLI** - Must be installed globally for deployment

## Quick Reference

**Collection IDs**: Always lowercase, hyphenated, no accents.  
**Precio Format**: Integer (Argentine pesos), formatted with `Intl.NumberFormat('es-AR')` for display.  
**Hosting URL**: `https://digital-menu-4e904.web.app`  
**Project Region**: Consider `southamerica-east1` for Argentina-based users.
