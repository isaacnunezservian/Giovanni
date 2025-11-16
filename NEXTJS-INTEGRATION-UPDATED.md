# 🔗 Next.js Integration - Updated for Category Ordering

## Overview

This document explains how to integrate the updated menu system (with 19 categories and dynamic ordering) with your Next.js website.

## What Changed

- **19 Categories Total**: 6 original + 13 new cafetería categories
- **Dynamic Category Ordering**: Categories are now stored in `_categoriesMeta` collection with an editable `order` field
- **Admin-Controlled Display Order**: The order you set in the admin panel determines how categories appear on your website

## Implementation

### Step 1: Update `lib/firebaseClient.js`

Replace your existing `getMenuData()` function with this updated version:

```javascript
// lib/firebaseClient.js
import { initializeApp, getApps } from 'firebase/app';
import { getFirestore, collection, getDocs, query, orderBy } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "YOUR_API_KEY_HERE",
  authDomain: "digital-menu-4e904.firebaseapp.com",
  projectId: "digital-menu-4e904",
  storageBucket: "digital-menu-4e904.firebasestorage.app",
  messagingSenderId: "703031508575",
  appId: "YOUR_APP_ID_HERE"
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const db = getFirestore(app);

/**
 * Fetches all menu categories with their items, respecting the order defined in admin panel
 * @returns {Promise<Array>} Array of categories with their items, ordered by the 'order' field
 */
export async function getMenuData() {
  const menuCategories = [];
  
  try {
    // 1. Fetch categories from _categoriesMeta, ordered by 'order' field
    const categoriesQuery = query(collection(db, '_categoriesMeta'), orderBy('order', 'asc'));
    const categoriesSnapshot = await getDocs(categoriesQuery);
    
    // 2. For each category, fetch its items
    for (const categoryDoc of categoriesSnapshot.docs) {
      const categoryData = categoryDoc.data();
      
      try {
        // Fetch items for this category
        const itemsQuery = query(collection(db, categoryData.id), orderBy('orden', 'asc'));
        const itemsSnapshot = await getDocs(itemsQuery);
        
        const items = itemsSnapshot.docs.map(doc => {
          const data = doc.data();
          return {
            id: doc.id,
            name: data.nombre,
            description: data.descripcion || '',
            price: data.precio,
            orden: data.orden
          };
        });

        menuCategories.push({
          id: categoryData.id,
          name: categoryData.displayName,
          icon: categoryData.icon,
          order: categoryData.order,
          items: items
        });
      } catch (error) {
        console.error(`Error loading items for category ${categoryData.id}:`, error);
      }
    }
    
    return menuCategories;
  } catch (error) {
    console.error('Error loading menu data:', error);
    return [];
  }
}

/**
 * Gets items for a specific category
 * @param {string} categoryId - Category collection ID
 * @returns {Promise<Array>} Array of items
 */
export async function getCategoryItems(categoryId) {
  try {
    const q = query(collection(db, categoryId), orderBy('orden'));
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error(`Error loading items for ${categoryId}:`, error);
    return [];
  }
}

export { db };
```

### Step 2: Update Your Menu Component

If you're using a Server Component (recommended):

```typescript
// app/menu/page.tsx or components/MenuWrapper.tsx
import { getMenuData } from '@/lib/firebaseClient';

export const revalidate = 60; // Revalidate every 60 seconds

export default async function MenuPage() {
  const menuCategories = await getMenuData();
  
  if (!menuCategories || menuCategories.length === 0) {
    return (
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-500">Cargando menú...</p>
        </div>
      </section>
    );
  }

  return (
    <section id="menu" className="py-20 bg-gradient-to-b from-white to-cream/30">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-12">
          Nuestro Menú
        </h1>

        <div className="space-y-16">
          {menuCategories.map((category) => (
            <div key={category.id} className="animate-fade-in">
              <h2 className="text-3xl font-bold mb-8 text-center flex items-center justify-center gap-3">
                <span className="text-4xl">{category.icon}</span>
                {category.name}
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.items.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-lg">{item.name}</h3>
                      <span className="text-2xl font-bold text-primary whitespace-nowrap ml-4">
                        ${item.price.toLocaleString('es-AR')}
                      </span>
                    </div>
                    {item.description && (
                      <p className="text-sm text-gray-600 mt-2">
                        {item.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

### Step 3: Deploy

```bash
# Test locally first
npm run dev

# Build and deploy
npm run build
git add .
git commit -m "Update menu integration with 19 categories and dynamic ordering"
git push origin main
```

Netlify will automatically deploy your changes.

## Key Features

✅ **19 Categories**: All original and new cafetería categories included  
✅ **Dynamic Ordering**: Categories display in the order you set in admin panel  
✅ **No Code Changes Needed**: When you change category order in admin, it reflects on website automatically  
✅ **ISR Caching**: Next.js caches data for 60 seconds for optimal performance  
✅ **Real-time Updates**: Price and item changes from admin appear within 60 seconds  

## Testing

1. **Admin Panel**: Change the order of a category (e.g., move "CAFÉ ESPECIAL" to position 3)
2. **Wait 60 seconds**: For ISR to revalidate
3. **Refresh Your Website**: The category should now appear in the new position

## Troubleshooting

**Categories not appearing?**
- Verify `npm run init-data` was executed successfully
- Check Firebase Console → Firestore → Verify `_categoriesMeta` collection exists

**Order not updating?**
- Clear Next.js cache: Delete `.next` folder and rebuild
- Verify revalidation time: Lower `export const revalidate = 10` for faster updates during testing

**Items missing?**
- Verify all 19 collections exist in Firestore
- Check browser console for Firebase errors

## Environment Variables (Recommended)

Create `.env.local`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=digital-menu-4e904.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=digital-menu-4e904
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=digital-menu-4e904.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=703031508575
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

Then in Netlify:
1. Site settings → Environment variables
2. Add all `NEXT_PUBLIC_FIREBASE_*` variables

## All 19 Categories

1. Promociones Especiales 🎉
2. Combos ☕
3. Sandwiches 🥪
4. Avocado Toast 🥑
5. Ensaladas & Saludable 🥗
6. Brunch Para Compartir 🍽️
7. CAFÉ DE ESPECIALIDAD ☕
8. NUEVOS INGRESOS ✨
9. CAFÉ ESPECIAL 🌟
10. PASTELERÍA 🍰
11. TORTAS 🎂
12. ALFAJORES 🍪
13. SUNDAES 🍧
14. JUGOS NATURALES 🍓
15. BATIDOS 🥛
16. LICUADOS 🍹
17. BEBIDAS SIN ALCOHOL 🥤
18. CERVEZAS 🍺
19. LATAS 🍻

---

✅ **Your menu is now fully dynamic and controlled from the admin panel!**
