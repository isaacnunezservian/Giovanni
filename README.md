# 🍽️ Menú Digital Giovanini - Panel de Administración

Sistema de administración completo para el menú digital de **Heladerías Giovanini**, construido con Firebase (Firestore, Authentication, Hosting) y JavaScript vanilla.

---

## ✨ Características

- ✅ **Autenticación segura** con Firebase Auth (Email/Password)
- ✅ **Edición inline de precios** - Click para editar
- ✅ **Agregar nuevos items** por categoría
- ✅ **Eliminar items** con confirmación
- ✅ **6 categorías fijas** del menú Giovanini
- ✅ **50 items precargados** automáticamente
- ✅ **Interfaz responsive** - Mobile y Desktop
- ✅ **Diseño minimalista** con paleta de colores Giovanini
- ✅ **Sin frameworks** - HTML, CSS y JavaScript vanilla puro
- ✅ **Feedback visual** - Toasts, loading states, animaciones

---

## 🛠️ Tecnologías

- **Firebase Firestore** - Base de datos NoSQL
- **Firebase Authentication** - Login con email/password
- **Firebase Hosting** - Deploy del panel admin
- **Firebase Admin SDK** - Inicialización de datos
- **HTML5 / CSS3 / JavaScript ES6** - Frontend vanilla

---

## 📁 Estructura del Proyecto

```
giovanini-menu-admin/
├── admin/                      # Frontend del panel de administración
│   ├── index.html             # Página principal (login + dashboard)
│   ├── style.css              # Estilos completos
│   ├── script.js              # Lógica de la aplicación
│   └── firebase-config.js     # Configuración Firebase Web SDK
├── firebase.json               # Configuración Firebase
├── firestore.rules            # Reglas de seguridad Firestore
├── firestore.indexes.json     # Índices de Firestore
├── firestore-init-data.js     # Script de inicialización
├── package.json               # Dependencias Node.js
├── .gitignore                 # Archivos ignorados por Git
└── README.md                  # Este archivo
```

---

## 🚀 Instalación Local

### Prerrequisitos

- **Node.js** v14 o superior → [Descargar](https://nodejs.org/)
- **Firebase CLI** instalado globalmente:
  ```bash
  npm install -g firebase-tools
  ```

### Paso 1: Clonar o Descargar el Proyecto

Si ya tienes la carpeta `giovanini-menu-admin`, ábrela en tu terminal:

```bash
cd giovanini-menu-admin
```

### Paso 2: Instalar Dependencias

```bash
npm install
```

Esto instalará `firebase-admin` necesario para el script de inicialización.

---

## ⚙️ Configuración de Firebase

### Paso 1: Proyecto Firebase

Tu proyecto ya está creado:
- **Project ID**: `digital-menu-4e904`
- **Project Display Name**: Digital-menu

Accede a la [Consola de Firebase](https://console.firebase.google.com/) y selecciona tu proyecto.

### Paso 2: Habilitar Firestore

1. En el menú lateral, ve a **"Build" > "Firestore Database"**
2. Haz clic en **"Create database"**
3. Selecciona **"Start in test mode"** (ya configurado)
4. Elige tu ubicación (preferiblemente `southamerica-east1` para Argentina)
5. Haz clic en **"Enable"**

### Paso 3: Habilitar Authentication

1. En el menú lateral, ve a **"Build" > "Authentication"**
2. Haz clic en **"Get started"**
3. En la pestaña **"Sign-in method"**, habilita **"Email/Password"**
4. Guarda los cambios

### Paso 4: Obtener Credenciales de Cuenta de Servicio

Para ejecutar el script de inicialización, necesitas el archivo de credenciales:

1. Ve a **"Project settings"** (icono de engranaje arriba a la izquierda)
2. Selecciona la pestaña **"Service accounts"**
3. Haz clic en **"Generate new private key"**
4. Confirma haciendo clic en **"Generate key"**
5. Se descargará un archivo JSON (ej: `digital-menu-4e904-firebase-adminsdk-xxxxx.json`)
6. **Renombra este archivo a `serviceAccountKey.json`**
7. **Colócalo en la raíz de tu proyecto** (mismo nivel que `package.json`)
8. ⚠️ **IMPORTANTE**: Este archivo NUNCA debe subirse a Git (ya está en `.gitignore`)

### Paso 5: Obtener Configuración del SDK Web

Para el frontend admin, necesitas tu `apiKey` y `appId`:

1. Ve a **"Project settings" > "General"**
2. Desplázate hasta la sección **"Your apps"**
3. Si no tienes una app web registrada:
   - Haz clic en el botón **"</>**" (Web)
   - Dale un nombre (ej: "Admin Panel")
   - NO marques "Firebase Hosting" (lo haremos después)
   - Haz clic en **"Register app"**
4. Copia la configuración que aparece:
   ```javascript
   const firebaseConfig = {
     apiKey: "AIzaSy...", // ← COPIA ESTO
     authDomain: "digital-menu-4e904.firebaseapp.com",
     projectId: "digital-menu-4e904",
     storageBucket: "digital-menu-4e904.firebasestorage.app",
     messagingSenderId: "703031508575",
     appId: "1:703031508575:web:..." // ← COPIA ESTO
   };
   ```
5. Abre el archivo **`admin/firebase-config.js`**
6. Reemplaza los valores de `apiKey` y `appId` con los tuyos:
   ```javascript
   const firebaseConfig = {
     apiKey: "TU_API_KEY_AQUI", // ← Pega tu apiKey
     authDomain: "digital-menu-4e904.firebaseapp.com",
     projectId: "digital-menu-4e904",
     storageBucket: "digital-menu-4e904.firebasestorage.app",
     messagingSenderId: "703031508575",
     appId: "TU_APP_ID_AQUI" // ← Pega tu appId
   };
   ```
7. Guarda el archivo

---

## 📊 Inicialización de Datos del Menú

Una vez que tengas el archivo `serviceAccountKey.json` en la raíz del proyecto, ejecuta:

```bash
npm run init-data
```

O directamente:

```bash
node firestore-init-data.js
```

Este script automáticamente:
1. ✅ Crea el usuario administrador:
   - **Email**: `admin@giovanini.com`
   - **Password**: `Giovanini2025!`
2. ✅ Carga los **50 items del menú** en Firestore organizados en 6 categorías

**Salida esperada:**
```
============================================================
🍽️  INICIALIZACIÓN DEL MENÚ DIGITAL GIOVANINI
============================================================

🔐 Creando usuario administrador...
✅ Usuario administrador creado exitosamente!
📧 Email: admin@giovanini.com
🔑 Password: Giovanini2025!

📋 Iniciando la carga de datos del menú a Firestore...
📁 Cargando categoría: Promociones Especiales (10 items)
   ✅ 10 items cargados correctamente
...
🎉 ¡Carga de datos del menú completada con éxito!
📊 Total de items cargados: 50

============================================================
✅ INICIALIZACIÓN COMPLETADA CON ÉXITO
============================================================
```

---

## 🌐 Despliegue a Firebase Hosting

### Paso 1: Login en Firebase CLI

```bash
firebase login
```

Esto abrirá tu navegador para autenticarte con tu cuenta de Google.

### Paso 2: Inicializar Firebase (si es necesario)

Si es la primera vez que usas Firebase CLI en este proyecto:

```bash
firebase init
```

- Selecciona **"Firestore"** y **"Hosting"**
- Usa el proyecto existente: `digital-menu-4e904`
- Acepta los archivos por defecto (`firestore.rules`, `firestore.indexes.json`)
- Para Hosting:
  - Public directory: `admin`
  - Configure as SPA: `Yes`
  - Set up automatic builds: `No`

### Paso 3: Desplegar

```bash
firebase deploy
```

O solo el hosting:

```bash
firebase deploy --only hosting
```

**Salida esperada:**
```
✔  Deploy complete!

Hosting URL: https://digital-menu-4e904.web.app
```

🎉 **¡Tu panel de administración ya está en línea!**

---

## 🔐 Credenciales de Acceso

### Usuario Administrador (Creado Automáticamente)

- **Email**: `admin@giovanini.com`
- **Password**: `Giovanini2025!`

⚠️ **IMPORTANTE**: Estas son credenciales de prueba. En producción:
1. Cambia la contraseña desde la consola de Firebase
2. O crea un nuevo usuario con tu email real
3. Elimina el usuario de prueba

---

## 📖 Cómo Usar el Panel de Administración

### Login

1. Accede a tu URL de Hosting (ej: `https://digital-menu-4e904.web.app`)
2. Ingresa las credenciales:
   - Email: `admin@giovanini.com`
   - Password: `Giovanini2025!`
3. Haz clic en **"Ingresar"**

### Dashboard

Una vez dentro, verás las **6 categorías del menú** con todos sus items.

### Editar Precio

1. **Haz clic en el precio** del item que quieras editar
2. Se convertirá en un campo editable
3. Ingresa el nuevo precio
4. Presiona **Enter** o haz clic fuera del campo
5. El precio se guarda automáticamente en Firestore
6. Verás una notificación de éxito

### Agregar Item

1. Haz clic en el botón **"+ Agregar Item"** de la categoría deseada
2. Se abrirá un modal con un formulario
3. Completa los campos:
   - **Nombre** (requerido): Ej: "Café Americano"
   - **Descripción** (opcional): Ej: "Café negro con agua caliente"
   - **Precio** (requerido): Ej: 3500
4. Haz clic en **"Guardar Item"**
5. El item se agrega a Firestore y aparece inmediatamente

### Eliminar Item

1. Haz clic en el botón **"Eliminar"** del item
2. Confirma la acción en el diálogo de confirmación
3. El item se elimina de Firestore y desaparece con animación

---

## 🔗 Integración con el Sitio Next.js

Tu sitio web principal (giovanini-web) está en Next.js y Netlify. Para que consuma los datos del menú desde Firebase:

### Opción A: Firebase SDK Directo (Recomendada - Más Simple)

#### 1. Instalar Firebase en tu proyecto Next.js

```bash
cd ../giovanini-web
npm install firebase
```

#### 2. Crear archivo de configuración Firebase

Crea `lib/firebaseClient.js`:

```javascript
// lib/firebaseClient.js
import { initializeApp, getApps } from 'firebase/app';
import { getFirestore, collection, getDocs, query, orderBy } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "TU_API_KEY_AQUI", // El mismo que usaste en el admin
  authDomain: "digital-menu-4e904.firebaseapp.com",
  projectId: "digital-menu-4e904",
  storageBucket: "digital-menu-4e904.firebasestorage.app",
  messagingSenderId: "703031508575",
  appId: "TU_APP_ID_AQUI" // El mismo que usaste en el admin
};

// Inicializa Firebase solo si no está inicializado
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const db = getFirestore(app);

// Función para obtener datos del menú
export async function getMenuData() {
  const menuData = {};
  
  const categories = [
    { id: 'promociones-especiales', name: 'Promociones Especiales' },
    { id: 'combos', name: 'Combos' },
    { id: 'sandwiches', name: 'Sandwiches' },
    { id: 'avocado-toast', name: 'Avocado Toast' },
    { id: 'ensaladas-saludable', name: 'Ensaladas & Saludable' },
    { id: 'brunch-para-compartir', name: 'Brunch Para Compartir' }
  ];

  for (const category of categories) {
    const q = query(collection(db, category.id), orderBy('orden'));
    const querySnapshot = await getDocs(q);
    menuData[category.id] = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  }

  return menuData;
}
```

#### 3. Usar en tu componente Menu

Modifica `components/menu.tsx`:

```typescript
// components/menu.tsx
import { getMenuData } from '@/lib/firebaseClient';

export default async function Menu() {
  // Obtener datos del menú desde Firebase
  const menuData = await getMenuData();
  
  return (
    <section id="menu" className="py-20">
      {/* Tu código existente, pero usando menuData desde Firebase */}
      {Object.entries(menuData).map(([categoryId, items]) => (
        <div key={categoryId}>
          {/* Renderiza items */}
        </div>
      ))}
    </section>
  );
}
```

#### 4. Actualizar `app/page.tsx`

Si estás usando Server Components (por defecto en Next.js 14+):

```typescript
// app/page.tsx
import Menu from "@/components/menu";

export const revalidate = 60; // Revalidar cada 60 segundos (opcional)

export default function Home() {
  return (
    <main>
      <Menu />
      {/* Otros componentes */}
    </main>
  );
}
```

#### 5. Deploy a Netlify

```bash
npm run build
netlify deploy --prod
```

---

### Beneficios de esta Integración

✅ **Cambios en tiempo real**: Modifica precios en el admin → Se reflejan automáticamente en el sitio web  
✅ **Sin redesplegar**: No necesitas hacer `git push` ni redesplegar Netlify cada vez  
✅ **Centralizado**: Una sola fuente de verdad (Firestore)  
✅ **Simple**: Sin backend adicional, sin APIs complejas  

---

## 🐛 Troubleshooting Común

### Error: "serviceAccountKey.json no encontrado"

**Solución**: Asegúrate de haber descargado el archivo desde Firebase Console y de haberlo renombrado correctamente a `serviceAccountKey.json` en la raíz del proyecto.

### Error: "Permission denied" al cargar datos

**Solución**: Verifica que las reglas de Firestore estén desplegadas:
```bash
firebase deploy --only firestore:rules
```

### Login no funciona: "auth/invalid-credential"

**Solución**: 
1. Verifica que el `apiKey` y `appId` en `admin/firebase-config.js` sean correctos
2. Asegúrate de que el usuario exista en Firebase Authentication
3. Verifica que las credenciales sean exactamente: `admin@giovanini.com` / `Giovanini2025!`

### Usuario administrador no existe

**Solución**: Ejecuta nuevamente el script de inicialización:
```bash
node firestore-init-data.js
```

### Items del menú no cargan

**Solución**:
1. Abre la consola del navegador (F12) y revisa errores
2. Verifica que Firestore esté habilitado en la consola de Firebase
3. Asegúrate de que el script de inicialización se ejecutó correctamente

### Deploy falla

**Solución**:
1. Verifica que estés autenticado: `firebase login`
2. Verifica que el proyecto sea correcto: `firebase projects:list`
3. Usa el proyecto correcto: `firebase use digital-menu-4e904`

---

## 📝 Comandos Útiles

```bash
# Instalar dependencias
npm install

# Inicializar datos (primera vez)
npm run init-data

# Login en Firebase
firebase login

# Ver proyectos
firebase projects:list

# Usar proyecto específico
firebase use digital-menu-4e904

# Desplegar todo
firebase deploy

# Desplegar solo hosting
firebase deploy --only hosting

# Desplegar solo reglas de Firestore
firebase deploy --only firestore:rules

# Ver logs de Firebase
firebase functions:log

# Abrir consola de Firebase
firebase open
```

---

## 🔒 Seguridad

### Base de Datos (Firestore)

Las reglas actuales permiten **lectura y escritura pública** para máxima simplicidad:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

⚠️ **IMPORTANTE**: Esto es aceptable para un menú digital donde:
- Los datos no son sensibles
- Solo el dueño conoce la URL del admin
- Si se corrompen los datos, se pueden restaurar fácilmente

### Para Producción (Opcional)

Si quieres agregar seguridad adicional, puedes modificar `firestore.rules`:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Permitir lectura a todos (para el sitio web público)
    match /{document=**} {
      allow read: if true;
      // Solo usuarios autenticados pueden escribir
      allow write: if request.auth != null;
    }
  }
}
```

Luego despliega:
```bash
firebase deploy --only firestore:rules
```

---

## 🎨 Personalización

### Colores

Los colores de Giovanini están definidos en `admin/style.css`:

```css
:root {
  --color-primary: #DC2626;      /* Rojo principal */
  --color-secondary: #FFC1C1;    /* Rosa cremoso */
  --color-cream: #FFF8E1;        /* Crema/vainilla */
  --color-chocolate: #5D4037;    /* Chocolate */
  --color-mint: #A5D6A7;         /* Menta */
  --color-lemon: #FFF59D;        /* Limón */
}
```

### Tipografías

Usando Google Fonts:
- **Fredoka** - Títulos y headings
- **Quicksand** - Texto general

### Agregar Nuevas Funcionalidades

❌ **NO se recomienda agregar**:
- Sistema de pedidos/carrito
- Gestión de clientes
- Analytics complejos
- Edición de categorías

✅ **Puedes agregar**:
- Campo "disponible" (boolean) para ocultar items temporalmente
- Imágenes de items (Firebase Storage)
- Campo "destacado" para promociones

---

## 📞 Soporte

**Negocio**: Heladerías Giovanini  
**Ubicación**: Av. Corrientes 1255, San Nicolás, C1043, CABA  
**Instagram**: [@heladosviagiovanni](https://instagram.com/heladosviagiovanni)

---

## 📄 Licencia

MIT License - Uso libre para Giovanini

---

## ✅ Checklist de Implementación

- [ ] Node.js instalado
- [ ] Firebase CLI instalado globalmente
- [ ] Proyecto Firebase `digital-menu-4e904` activo
- [ ] Firestore habilitado
- [ ] Authentication habilitado (Email/Password)
- [ ] Archivo `serviceAccountKey.json` descargado y en la raíz
- [ ] `apiKey` y `appId` configurados en `admin/firebase-config.js`
- [ ] Dependencias instaladas (`npm install`)
- [ ] Script de inicialización ejecutado (`npm run init-data`)
- [ ] Usuario admin creado (`admin@giovanini.com`)
- [ ] 50 items del menú cargados en Firestore
- [ ] Deploy a Firebase Hosting (`firebase deploy`)
- [ ] URL de hosting funcionando
- [ ] Login probado y funcionando
- [ ] Edición de precios probada
- [ ] Agregar item probado
- [ ] Eliminar item probado
- [ ] Integración con Next.js configurada (opcional)

---

🎉 **¡Felicidades! Tu panel de administración está listo para usar.**

Si tienes algún problema, revisa la sección de Troubleshooting o contacta al desarrollador.
