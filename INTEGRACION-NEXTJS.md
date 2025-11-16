# 🔗 Guía de Integración: Firebase Menu → Next.js

## Cómo conectar el menú de Firebase con tu sitio Next.js en Netlify

---

## 📋 Resumen

Esta guía te muestra cómo hacer que tu sitio web Next.js (giovanini-web) lea los datos del menú desde Firebase Firestore en lugar de tenerlos hardcodeados.

**Resultado**: Cuando actualices precios o agregues items en el panel admin, los cambios se reflejarán automáticamente en tu sitio web sin necesidad de redesplegar.

---

## 🚀 Implementación Paso a Paso

### Paso 1: Instalar Firebase en el Proyecto Next.js

Abre una terminal en la carpeta de tu proyecto Next.js:

```bash
cd c:\Users\Rafael\Desktop\Giovanini\giovanini-web
npm install firebase
```

---

### Paso 2: Crear Archivo de Configuración de Firebase

Crea un nuevo archivo `lib/firebaseClient.js`:

```javascript
// lib/firebaseClient.js
import { initializeApp, getApps } from 'firebase/app';
import { getFirestore, collection, getDocs, query, orderBy } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "TU_API_KEY_AQUI", // ⚠️ Obtén esto de Firebase Console
  authDomain: "digital-menu-4e904.firebaseapp.com",
  projectId: "digital-menu-4e904",
  storageBucket: "digital-menu-4e904.firebasestorage.app",
  messagingSenderId: "703031508575",
  appId: "TU_APP_ID_AQUI" // ⚠️ Obtén esto de Firebase Console
};

// Inicializa Firebase solo si no está inicializado
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const db = getFirestore(app);

// Mapeo de IDs de colección a nombres legibles
const CATEGORY_NAMES = {
  'promociones-especiales': 'Promociones Especiales',
  'combos': 'Combos',
  'sandwiches': 'Sandwiches',
  'avocado-toast': 'Avocado Toast',
  'ensaladas-saludable': 'Ensaladas & Saludable',
  'brunch-para-compartir': 'Brunch Para Compartir'
};

const CATEGORY_EMOJIS = {
  'promociones-especiales': '🎉',
  'combos': '☕',
  'sandwiches': '🥪',
  'avocado-toast': '🥑',
  'ensaladas-saludable': '🥗',
  'brunch-para-compartir': '🍽️'
};

/**
 * Obtiene todos los datos del menú desde Firestore
 * @returns {Promise<Array>} Array de categorías con sus items
 */
export async function getMenuData() {
  const menuCategories = [];
  
  const categoryIds = [
    'promociones-especiales',
    'combos',
    'sandwiches',
    'avocado-toast',
    'ensaladas-saludable',
    'brunch-para-compartir'
  ];

  for (const categoryId of categoryIds) {
    try {
      const q = query(collection(db, categoryId), orderBy('orden'));
      const querySnapshot = await getDocs(q);
      
      const items = querySnapshot.docs.map(doc => ({
        id: doc.id,
        nombre: doc.data().nombre,
        descripcion: doc.data().descripcion || '',
        precio: doc.data().precio,
        orden: doc.data().orden
      }));

      menuCategories.push({
        id: categoryId,
        name: CATEGORY_NAMES[categoryId],
        emoji: CATEGORY_EMOJIS[categoryId],
        items: items
      });
    } catch (error) {
      console.error(`Error al cargar categoría ${categoryId}:`, error);
    }
  }

  return menuCategories;
}

/**
 * Obtiene items de una categoría específica
 * @param {string} categoryId - ID de la categoría
 * @returns {Promise<Array>} Array de items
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
    console.error(`Error al cargar items de ${categoryId}:`, error);
    return [];
  }
}

export { db };
```

**⚠️ IMPORTANTE**: Reemplaza `TU_API_KEY_AQUI` y `TU_APP_ID_AQUI` con tus valores reales de Firebase Console (los mismos que usaste en el admin).

---

### Paso 3: Actualizar el Componente Menu

#### Opción A: Server Component (Recomendada)

Modifica `components/menu.tsx` para que sea un Server Component:

```typescript
// components/menu.tsx
import { getMenuData } from '@/lib/firebaseClient';

export default async function Menu() {
  // Obtener datos del menú desde Firebase
  const menuCategories = await getMenuData();
  
  return (
    <section id="menu" className="py-20 bg-gradient-to-b from-white to-cream/30">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 font-display text-primary">
          Nuestro Menú
        </h2>
        <p className="text-center text-text-light mb-12 max-w-2xl mx-auto">
          Preparado con amor cada día
        </p>

        <div className="space-y-16">
          {menuCategories.map((category) => (
            <div key={category.id} className="animate-fade-in">
              <h3 className="text-3xl font-bold mb-8 text-center font-display text-chocolate flex items-center justify-center gap-3">
                <span className="text-4xl">{category.emoji}</span>
                {category.name}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.items.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-border hover:border-secondary"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-lg text-text font-display">
                        {item.nombre}
                      </h4>
                      <span className="text-2xl font-bold text-primary whitespace-nowrap ml-4">
                        ${item.precio.toLocaleString('es-AR')}
                      </span>
                    </div>
                    {item.descripcion && (
                      <p className="text-sm text-text-light mt-2">
                        {item.descripcion}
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

#### Opción B: Client Component (Si necesitas interactividad)

Si necesitas funcionalidades del lado del cliente (filtros, búsqueda, etc.):

```typescript
// components/menu.tsx
'use client';

import { useEffect, useState } from 'react';
import { getMenuData } from '@/lib/firebaseClient';

export default function Menu() {
  const [menuCategories, setMenuCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchMenu() {
      try {
        const data = await getMenuData();
        setMenuCategories(data);
      } catch (err) {
        console.error('Error al cargar menú:', err);
        setError('Error al cargar el menú');
      } finally {
        setLoading(false);
      }
    }

    fetchMenu();
  }, []);

  if (loading) {
    return (
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
          <p className="mt-4 text-text-light">Cargando menú...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-error">{error}</p>
        </div>
      </section>
    );
  }

  return (
    <section id="menu" className="py-20 bg-gradient-to-b from-white to-cream/30">
      {/* Mismo código de renderizado que en Opción A */}
    </section>
  );
}
```

---

### Paso 4: Eliminar Datos Hardcodeados

Si tenías datos hardcodeados en `data/menu-data.tsx`, puedes:

1. **Eliminar el archivo** (ya no lo necesitas)
2. O **mantenerlo como fallback** en caso de que Firebase falle:

```typescript
// lib/firebaseClient.js
import { menuDataFallback } from '@/data/menu-data';

export async function getMenuData() {
  try {
    // Intentar cargar desde Firebase
    const menuCategories = [];
    // ... código de Firebase ...
    return menuCategories;
  } catch (error) {
    console.error('Error al cargar desde Firebase, usando fallback:', error);
    return menuDataFallback; // Datos de respaldo
  }
}
```

---

### Paso 5: Actualizar app/page.tsx

Si estás usando Server Components:

```typescript
// app/page.tsx
import Hero from "@/components/hero";
import About from "@/components/about";
import Menu from "@/components/menu";
import Gallery from "@/components/gallery";
import Contact from "@/components/contact";

// Revalidar cada 60 segundos para obtener datos frescos
export const revalidate = 60;

// O usar revalidación bajo demanda
// export const dynamic = 'force-dynamic';

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Menu />
      <Gallery />
      <Contact />
    </main>
  );
}
```

**Opciones de revalidación**:
- `export const revalidate = 60;` → Revalida cada 60 segundos
- `export const revalidate = 300;` → Revalida cada 5 minutos
- `export const dynamic = 'force-dynamic';` → Siempre datos frescos (sin cache)

---

### Paso 6: Configurar Variables de Entorno (Opcional pero Recomendado)

Crea un archivo `.env.local` en la raíz de tu proyecto Next.js:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSy...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=digital-menu-4e904.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=digital-menu-4e904
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=digital-menu-4e904.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=703031508575
NEXT_PUBLIC_FIREBASE_APP_ID=1:703031508575:web:...
```

Luego modifica `lib/firebaseClient.js`:

```javascript
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
};
```

**En Netlify**:
1. Ve a tu sitio en Netlify Dashboard
2. Site settings > Environment variables
3. Agrega todas las variables `NEXT_PUBLIC_FIREBASE_*`

---

### Paso 7: Probar Localmente

```bash
npm run dev
```

Abre `http://localhost:3000` y verifica que el menú cargue correctamente desde Firebase.

---

### Paso 8: Deploy a Netlify

```bash
npm run build
```

Si el build es exitoso:

```bash
git add .
git commit -m "Integrar Firebase para menú dinámico"
git push origin main
```

Netlify desplegará automáticamente los cambios.

---

## 🎯 Ventajas de esta Integración

✅ **Actualizaciones instantáneas**: Cambia precios en el admin → Se reflejan en el sitio  
✅ **Sin redespliegue**: No necesitas hacer push a Git ni esperar el build  
✅ **Centralizado**: Una sola fuente de verdad (Firestore)  
✅ **Escalable**: Fácil de mantener y extender  
✅ **Performante**: Next.js cachea los datos con ISR (Incremental Static Regeneration)  

---

## 📊 Estrategias de Revalidación

### 1. Revalidación por Tiempo (ISR)

```typescript
export const revalidate = 60; // Revalidar cada 60 segundos
```

**Pros**:
- Balance entre performance y datos frescos
- Reduce llamadas a Firebase
- Mejor para tráfico alto

**Contras**:
- Cambios pueden tardar hasta 60 segundos en aparecer

---

### 2. Revalidación Bajo Demanda

Crear un endpoint API para revalidar manualmente:

```typescript
// app/api/revalidate/route.ts
import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const { secret } = await request.json();
  
  // Validar secret (opcional)
  if (secret !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json({ error: 'Invalid secret' }, { status: 401 });
  }
  
  revalidatePath('/');
  
  return NextResponse.json({ revalidated: true });
}
```

Luego, desde el admin, después de actualizar el menú:

```javascript
// En admin/script.js, después de updateDoc o addDoc
await fetch('https://tu-sitio.netlify.app/api/revalidate', {
  method: 'POST',
  body: JSON.stringify({ secret: 'tu-secret-aqui' })
});
```

---

### 3. Sin Cache (Siempre Fresco)

```typescript
export const dynamic = 'force-dynamic';
```

**Pros**:
- Datos siempre actualizados
- Sin delay

**Contras**:
- Más lento
- Más llamadas a Firebase
- Mayor costo

---

## 🐛 Troubleshooting

### Error: "Firebase config is invalid"

**Solución**: Verifica que `apiKey` y `appId` sean correctos en `lib/firebaseClient.js`

### Error: "Collection not found"

**Solución**: Asegúrate de haber ejecutado `npm run init-data` en el proyecto admin

### Menú no se actualiza después de cambios

**Solución**:
1. Si estás en desarrollo, reinicia el servidor (`npm run dev`)
2. Si estás en producción, espera el tiempo de revalidación o fuerza un nuevo deploy

### Build falla en Netlify

**Solución**:
1. Verifica que las variables de entorno estén configuradas en Netlify
2. Asegúrate de que `firebase` esté en `dependencies`, no en `devDependencies`

---

## 🔒 Consideraciones de Seguridad

✅ **API Key pública**: Es seguro exponer `apiKey` y `appId` en el frontend  
✅ **Lectura pública**: Las reglas de Firestore permiten lectura a todos (es un menú público)  
❌ **NO incluir**: Nunca expongas `serviceAccountKey.json` en el frontend  

---

## 📈 Optimizaciones Adicionales (Opcional)

### 1. Cache en Memory

```javascript
let menuCache = null;
let cacheTime = null;
const CACHE_DURATION = 60000; // 1 minuto

export async function getMenuData() {
  const now = Date.now();
  
  if (menuCache && cacheTime && (now - cacheTime) < CACHE_DURATION) {
    return menuCache;
  }
  
  const data = await fetchFromFirebase();
  menuCache = data;
  cacheTime = now;
  
  return data;
}
```

### 2. Lazy Loading de Categorías

```typescript
'use client';

export default function Menu() {
  const [visibleCategories, setVisibleCategories] = useState(2);
  
  return (
    <>
      {menuCategories.slice(0, visibleCategories).map(...)}
      {visibleCategories < menuCategories.length && (
        <button onClick={() => setVisibleCategories(v => v + 2)}>
          Ver más categorías
        </button>
      )}
    </>
  );
}
```

---

## ✅ Checklist de Integración

- [ ] Firebase instalado en Next.js (`npm install firebase`)
- [ ] `lib/firebaseClient.js` creado con configuración correcta
- [ ] `apiKey` y `appId` configurados
- [ ] Componente `Menu` actualizado para usar Firebase
- [ ] Datos hardcodeados eliminados o usados como fallback
- [ ] Estrategia de revalidación configurada
- [ ] Variables de entorno configuradas (opcional)
- [ ] Probado localmente (`npm run dev`)
- [ ] Build exitoso (`npm run build`)
- [ ] Variables de entorno agregadas en Netlify (si aplica)
- [ ] Deploy a Netlify exitoso
- [ ] Menú carga correctamente en producción
- [ ] Prueba de actualización: Cambiar precio en admin → Verificar en sitio

---

🎉 **¡Integración completa! Tu menú ahora es dinámico.**

Cualquier cambio que hagas en el panel de administración se reflejará automáticamente en tu sitio web de Giovanini.
