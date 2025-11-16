// firestore-init-data.js
const admin = require('firebase-admin');

// ⚠️ IMPORTANTE: DEBES REEMPLAZAR './serviceAccountKey.json' 
// CON LA RUTA REAL A TU ARCHIVO JSON DE CREDENCIALES DE CUENTA DE SERVICIO.
// Descarga este archivo desde Project settings > Service accounts > Generate new private key en la consola de Firebase.
const serviceAccount = require('./serviceAccountKey.json'); // <-- ACTUALIZA ESTO

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();
const auth = admin.auth();

// --- DEFINICIONES DE TODAS LAS CATEGORÍAS (Antiguas y Nuevas) ---
const categoryDefinitions = [
  { id: "promociones-especiales", displayName: "Promociones Especiales", icon: "🎉", order: 1 },
  { id: "combos", displayName: "Combos", icon: "☕", order: 2 },
  { id: "sandwiches", displayName: "Sandwiches", icon: "🥪", order: 3 },
  { id: "avocado-toast", displayName: "Avocado Toast", icon: "🥑", order: 4 },
  { id: "ensaladas-saludable", displayName: "Ensaladas & Saludable", icon: "🥗", order: 5 },
  { id: "brunch-para-compartir", displayName: "Brunch Para Compartir", icon: "🍽️", order: 6 },
  { id: "cafeteria-cafe-de-especialidad", displayName: "CAFÉ DE ESPECIALIDAD", icon: "☕", order: 7 },
  { id: "cafeteria-nuevos-ingresos", displayName: "NUEVOS INGRESOS", icon: "✨", order: 8 },
  { id: "cafeteria-cafe-especial", displayName: "CAFÉ ESPECIAL", icon: "🌟", order: 9 },
  { id: "pasteleria", displayName: "PASTELERÍA", icon: "🍰", order: 10 },
  { id: "tortas", displayName: "TORTAS", icon: "🎂", order: 11 },
  { id: "alfajores", displayName: "ALFAJORES", icon: "🍪", order: 12 },
  { id: "sundaes", displayName: "SUNDAES", icon: "🍧", order: 13 },
  { id: "jugos-naturales", displayName: "JUGOS NATURALES", icon: "🍓", order: 14 },
  { id: "batidos", displayName: "BATIDOS", icon: "🥛", order: 15 },
  { id: "licuados", displayName: "LICUADOS", icon: "🍹", order: 16 },
  { id: "bebidas-sin-alcohol", displayName: "BEBIDAS SIN ALCOHOL", icon: "🥤", order: 17 },
  { id: "cervezas", displayName: "CERVEZAS", icon: "🍺", order: 18 },
  { id: "latas", displayName: "LATAS", icon: "🍻", order: 19 },
];

// --- TODOS LOS DATOS DEL MENÚ DE GIOVANINI ---
const menuData = {
  // --- CATEGORÍAS ORIGINALES ---
  "promociones-especiales": [
    { nombre: "PROMO 1", descripcion: "Café + 3 tostadas (queso/mermelada) + jugo + más café", precio: 9400, orden: 1 },
    { nombre: "PROMO 2", descripcion: "Tostado de miga JYQ + jugo + café", precio: 9600, orden: 2 },
    { nombre: "PROMO 3", descripcion: "Tostado árabe JYQ + jugo + café", precio: 8500, orden: 3 },
    { nombre: "PROMO 4", descripcion: "Miga JYQ + exprimido", precio: 7800, orden: 4 },
    { nombre: "PROMO 5", descripcion: "Porción de torta + jugo + café", precio: 5300, orden: 5 },
    { nombre: "PROMO 6", descripcion: "2 medialunas + jugo + café", precio: 7300, orden: 6 },
    { nombre: "PROMO 7", descripcion: "Yogurt con granola, fruta, jugo + café", precio: 7000, orden: 7 },
    { nombre: "PROMO 8", descripcion: "Omelette 3 huevos JYQ, pan, palta, cherry, jugo + café", precio: 9500, orden: 8 },
    { nombre: "PROMO 9", descripcion: "Avo Toast palta, cherry, queso crema, huevo + jugo + café", precio: 7800, orden: 9 },
    { nombre: "PROMO 10", descripcion: "Beggel salmón ahumado + jugo + café", precio: 7800, orden: 10 }
  ],
  "combos": [
    { nombre: "Latte + Croissant", descripcion: "", precio: 7500, orden: 1 },
    { nombre: "Capuchino + Alfajor", descripcion: "", precio: 7800, orden: 2 },
    { nombre: "Latte + Pan de Chocolate", descripcion: "", precio: 8000, orden: 3 },
    { nombre: "Latte + Budín", descripcion: "", precio: 8600, orden: 4 },
    { nombre: "Latte + Roll de Canela/Manzana", descripcion: "", precio: 8800, orden: 5 },
    { nombre: "Latte + Capuchino + 2 Medialunas", descripcion: "", precio: 9300, orden: 6 },
    { nombre: "Capuchino + Exprimido", descripcion: "", precio: 7700, orden: 7 },
    { nombre: "Miga JYQ + Licuado", descripcion: "", precio: 9800, orden: 8 },
    { nombre: "Miga JYQ + Limonada", descripcion: "", precio: 7800, orden: 9 },
    { nombre: "Árabe JYQ + Licuado", descripcion: "", precio: 9800, orden: 10 },
    { nombre: "Árabe JYQ + Exprimido", descripcion: "", precio: 8000, orden: 11 },
    { nombre: "Medio Miga + Coca Cola", descripcion: "", precio: 7000, orden: 12 },
    { nombre: "Árabe + Coca Cola", descripcion: "", precio: 7000, orden: 13 },
    { nombre: "Miga + Coca Cola", descripcion: "", precio: 9000, orden: 14 }
  ],
  "sandwiches": [
    { nombre: "Tostado de Miga JYQ", descripcion: "", precio: 7800, orden: 1 },
    { nombre: "Tostado de Miga JYQ y Tomate", descripcion: "", precio: 8300, orden: 2 },
    { nombre: "Tostado de Miga Queso y Tomate", descripcion: "", precio: 8500, orden: 3 },
    { nombre: "Tostado Árabe JYQ", descripcion: "", precio: 7500, orden: 4 },
    { nombre: "Tostado Árabe JYQ y Tomate", descripcion: "", precio: 8300, orden: 5 },
    { nombre: "Tostado Árabe JYQ y Pollo", descripcion: "", precio: 8500, orden: 6 },
    { nombre: "Tostado de Miga JYQ y Huevo", descripcion: "", precio: 9200, orden: 7 },
    { nombre: "Super Giovanni", descripcion: "Pollo, palta, mayo, choclo", precio: 8000, orden: 8 },
    { nombre: "Cebolla Morada + Queso Fundido", descripcion: "En pan árabe", precio: 8500, orden: 9 },
    { nombre: "Beggel Salmón Ahumado", descripcion: "Queso crema, cebolla, rúcula, palta, salmón", precio: 9800, orden: 10 },
    { nombre: "Croissant Salmón Ahumado", descripcion: "Rúcula, palta, cherry, salmón", precio: 9500, orden: 11 },
    { nombre: "Croissant Huevo Revuelto", descripcion: "Con cherry + jugo", precio: 9700, orden: 12 }
  ],
  "avocado-toast": [
    { nombre: "Avo 1", descripcion: "Palta, cherry, queso crema, huevo - masa madre", precio: 8700, orden: 1 },
    { nombre: "Avo 2", descripcion: "Palta, queso crema, huevo revuelto", precio: 8700, orden: 2 },
    { nombre: "Avo 3", descripcion: "Palta, cherry, huevo revuelto", precio: 8700, orden: 3 },
    { nombre: "Avo 4", descripcion: "Palta, rúcula, tomate cherry", precio: 8600, orden: 4 },
    { nombre: "Avo 5", descripcion: "Palta, cherry, queso crema, rúcula, salmón", precio: 9800, orden: 5 }
  ],
  "ensaladas-saludable": [
    { nombre: "César Pollo", descripcion: "Lechuga, pollo, parmesano, croutons, aderezo césar", precio: 7000, orden: 1 },
    { nombre: "César Salmón", descripcion: "Lechuga, croutons, parmesano, salmón, césar", precio: 7000, orden: 2 },
    { nombre: "Ensalada de Atún", descripcion: "Lechuga, cherry, cebolla, palta, choclo, zanahoria, atún", precio: 7000, orden: 3 },
    { nombre: "Salad Veggie", descripcion: "Lechuga, tomate, palta, choclo, pepino, cebolla, zanahoria, nueces, huevo", precio: 8500, orden: 4 },
    { nombre: "Ensalada de Quinoa", descripcion: "Quinoa, garbanzos, choclo, pepino, tomate", precio: 7000, orden: 5 },
    { nombre: "Wraps de Pollo", descripcion: "Pollo, palta, morrón, lechuga, vinagreta", precio: 8000, orden: 6 },
    { nombre: "Super Giovanni Ensalada", descripcion: "Pollo, palta, mayo, choclo, cebolla, queso - pan árabe", precio: 7500, orden: 7 }
  ],
  "brunch-para-compartir": [
    { nombre: "BRUNCH 1", descripcion: "Árabe, panqueque, croissant, budín, alfajor, 2 medialunas JYQ, 2 exprimidos + 2 infusiones", precio: 17000, orden: 1 },
    { nombre: "BRUNCH 2", descripcion: "Roll canela, porción torta, 2 tostadas integrales, 2 medialunas, 2 exprimidos + 2 infusiones", precio: 17000, orden: 2 }
  ],

  // --- NUEVAS CATEGORÍAS (CAFETERÍA - VIA GIOVANNI) ---
  "cafeteria-cafe-de-especialidad": [
    { nombre: "Espreso/Pocillo", precio: 3000, descripcion: "", orden: 1 },
    { nombre: "Dopio/Café doble", precio: 3500, descripcion: "", orden: 2 },
    { nombre: "Americano/Jarrito", precio: 3500, descripcion: "", orden: 3 },
    { nombre: "Cortado", precio: 3500, descripcion: "", orden: 4 },
    { nombre: "Latte/Café con leche", precio: 4000, descripcion: "", orden: 5 },
    { nombre: "Iced Latte", precio: 4200, descripcion: "", orden: 6 },
    { nombre: "Flat White/Cortado doble", precio: 4200, descripcion: "", orden: 7 },
    { nombre: "Capuchino", precio: 4200, descripcion: "", orden: 8 },
    { nombre: "Capuchino", precio: 5500, descripcion: "(Caramel/Vainilla/Avellana/Chocolate)", orden: 9 },
    { nombre: "Submarino", precio: 4000, descripcion: "", orden: 10 },
    { nombre: "Chocolatada", precio: 3500, descripcion: "", orden: 11 },
    { nombre: "Lágrima/Taza de Leche tibia", precio: 3500, descripcion: "", orden: 12 },
    { nombre: "Té", precio: 3700, descripcion: "", orden: 13 },
    { nombre: "Té con Limón/Leche", precio: 4000, descripcion: "", orden: 14 },
    { nombre: "Matcha Latte", precio: 6000, descripcion: "", orden: 15 }
  ],
  "cafeteria-nuevos-ingresos": [
    { nombre: "LATTE / ICED LATTE SABORIZADO", precio: 5500, descripcion: "Pisco, Coca, Avellana, Caramel, Vainilla y Chocolate", orden: 1 }
  ],
  "cafeteria-cafe-especial": [
    { nombre: "Café Moca", precio: 5200, descripcion: "(un espresso, cacao, leche emulsionada)", orden: 1 },
    { nombre: "Nutellatte", precio: 5200, descripcion: "(un espresso Nutella más leche emulsionada)", orden: 2 },
    { nombre: "Capuchino Italiano", precio: 5300, descripcion: "(un shot de café, leche emulsionada, espuma de leche, chantilly, cacao y canela)", orden: 3 },
    { nombre: "Café Irlandés", precio: 5500, descripcion: "(Un shot de café, crema, whisky y canela)", orden: 4 },
    { nombre: "Café Italiano", precio: 4300, descripcion: "(un shot de café, crema chantilly y chocolate en rama)", orden: 5 },
    { nombre: "Afogato", precio: 5000, descripcion: "(helado a elección + espresso)", orden: 6 }
  ],
  "pasteleria": [
    { nombre: "Medialunas", precio: 1500, descripcion: "", orden: 1 },
    { nombre: "Churros", precio: 1500, descripcion: "", orden: 2 },
    { nombre: "Croissant", precio: 4000, descripcion: "", orden: 3 },
    { nombre: "Croissant", precio: 5000, descripcion: "(Pistacho, Dulce de leche, Pastelera, Jamón y queso)", orden: 4 },
    { nombre: "Pan de Chocolate", precio: 4500, descripcion: "", orden: 5 },
    { nombre: "Roll de Canela", precio: 4800, descripcion: "", orden: 6 },
    { nombre: "Roll de Manzana", precio: 4800, descripcion: "", orden: 7 },
    { nombre: "Budín", precio: 4200, descripcion: "", orden: 8 },
    { nombre: "Panqueques Saludables", precio: 10000, descripcion: "(Avena, huevo, banana, leche con fruta de estación y miel)", orden: 9 },
    { nombre: "Panqueques c/ dulce de leche", precio: 8000, descripcion: "", orden: 10 },
    { nombre: "Waffle con helado a elección", precio: 4200, descripcion: "", orden: 11 }
  ],
  "tortas": [
    { nombre: "Matilda", precio: 8500, descripcion: "", orden: 1 },
    { nombre: "Cheesecake", precio: 8500, descripcion: "", orden: 2 },
    { nombre: "Chocotorta", precio: 8500, descripcion: "", orden: 3 },
    { nombre: "Selva Negra", precio: 8500, descripcion: "", orden: 4 },
    { nombre: "Red Velvet", precio: 8500, descripcion: "", orden: 5 },
    { nombre: "Tiramisú", precio: 8500, descripcion: "", orden: 6 },
    { nombre: "Carrot Cake", precio: 8500, descripcion: "", orden: 7 }
  ],
  "alfajores": [
    { nombre: "Alfajor de Maicena", precio: 3500, descripcion: "", orden: 1 },
    { nombre: "Alfajor Cordobés", precio: 3500, descripcion: "(Leche, durazno, higo, membrillo pero)", orden: 2 },
    { nombre: "Alfajores Arroyito", precio: 3700, descripcion: "(Clásico, Dinamita, Molotov, Bomba, Pisco)", orden: 3 }
  ],
  "sundaes": [
    { nombre: "Sundae de vainilla", precio: 9500, descripcion: "(Helado de vainilla, Chantilly, nueces y salsa de Maracuyá)", orden: 1 },
    { nombre: "Sundae de Frutilla", precio: 9500, descripcion: "(Helado de Frutilla, Chantilly, salsa de frutilla y nueces)", orden: 2 },
    { nombre: "Bombón Escocés", precio: 9500, descripcion: "(Chocolate con almendra, dulce de leche, salsa de chocolate y nueces)", orden: 3 }
  ],
  "jugos-naturales": [
    { nombre: "Jugo Sorbito Mágico", precio: 6000, descripcion: "(Anana, mango, durazno, frambuesa, kiwi y naranja)", orden: 1 },
    { nombre: "Jugo Tropic", precio: 6000, descripcion: "(mango, banana, anana y naranja)", orden: 2 },
    { nombre: "Jugo Supremo", precio: 6000, descripcion: "(frutilla, frambuesa, arándanos, kiwi, durazno y banana)", orden: 3 },
    { nombre: "Adicional Jugo de naranja", precio: 3500, descripcion: "", orden: 4 },
    { nombre: "Jugo de Zanahoria", precio: 5500, descripcion: "(Exprimido de naranja, zanahoria y gengibre)", orden: 5 },
    { nombre: "Jugo de remolacha", precio: 5500, descripcion: "(remolacha, zanahoria y exprimido de naranja)", orden: 6 },
    { nombre: "Jugo verde", precio: 5500, descripcion: "(manzana verde, pepino, apio, gengibre, limón y espinaca)", orden: 7 },
    { nombre: "Jugo Naranja y Frutilla", precio: 5000, descripcion: "", orden: 8 },
    { nombre: "Exprimido de Naranja", precio: 5000, descripcion: "", orden: 9 },
    { nombre: "Limonada", precio: 5000, descripcion: "(con menta y gengibre)", orden: 10 },
    { nombre: "Ensaladas de frutas", precio: 5000, descripcion: "", orden: 11 }
  ],
  "batidos": [
    { nombre: "Smoothie de Frutilla", precio: 5600, descripcion: "", orden: 1 },
    { nombre: "Smoothie frutos del bosque", precio: 5400, descripcion: "", orden: 2 },
    { nombre: "Smoothie Mango Maracuyá", precio: 5400, descripcion: "", orden: 3 },
    { nombre: "Milk Shakes", precio: 4900, descripcion: "(helado a elección, leche chantilly)", orden: 4 },
    { nombre: "Frapuchino", precio: 4000, descripcion: "(helado a elección, café y chantilly)", orden: 5 }
  ],
  "licuados": [
    { nombre: "Banana", precio: 5500, descripcion: "", orden: 1 },
    { nombre: "Anana", precio: 6500, descripcion: "", orden: 2 },
    { nombre: "Frutilla", precio: 6500, descripcion: "", orden: 3 },
    { nombre: "Durazno y Frutilla", precio: 5500, descripcion: "", orden: 4 },
    { nombre: "Banana y Frutilla", precio: 5500, descripcion: "", orden: 5 },
    { nombre: "Mango y Kiwi", precio: 5500, descripcion: "", orden: 6 },
    { nombre: "Banana y Dulce de leche", precio: 5500, descripcion: "", orden: 7 }
  ],
  "bebidas-sin-alcohol": [
    { nombre: "Coca cola", precio: 3000, descripcion: "", orden: 1 },
    { nombre: "Sprite", precio: 3000, descripcion: "", orden: 2 },
    { nombre: "Fanta", precio: 3000, descripcion: "", orden: 3 },
    { nombre: "Agua saborizada", precio: 2500, descripcion: "", orden: 4 },
    { nombre: "Agua mineral", precio: 2500, descripcion: "", orden: 5 }
  ],
  "cervezas": [
    { nombre: "Brahma 1 L", precio: 6600, descripcion: "", orden: 1 },
    { nombre: "Miller 1 L", precio: 7000, descripcion: "", orden: 2 }
  ],
  "latas": [
    { nombre: "Brahma", precio: 4000, descripcion: "", orden: 1 },
    { nombre: "Miller", precio: 4500, descripcion: "", orden: 2 },
    { nombre: "Heineken", precio: 5300, descripcion: "", orden: 3 },
    { nombre: "Stella Artois", precio: 4000, descripcion: "", orden: 4 }
  ]
};
// --- Fin de todos los datos del menú ---

// Función para crear usuario admin
async function createAdminUser() {
  const adminEmail = 'admin@admin.com';
  const adminPassword = '123456';
  
  try {
    console.log('\n🔐 Creando usuario administrador...');
    const userRecord = await auth.createUser({
      email: adminEmail,
      password: adminPassword,
      emailVerified: true,
      disabled: false
    });
    console.log('✅ Usuario administrador creado exitosamente!');
    console.log('📧 Email:', adminEmail);
    console.log('🔑 Password:', adminPassword);
    console.log('UID:', userRecord.uid);
    return true;
  } catch (error) {
    if (error.code === 'auth/email-already-exists') {
      console.log('⚠️  Usuario administrador ya existe. Continuando...');
      return true;
    } else {
      console.error('❌ Error al crear usuario administrador:', error);
      return false;
    }
  }
}

// Función para cargar datos del menú
async function uploadMenuData() {
  console.log("\n📋 Iniciando la carga de datos del menú a Firestore...");
  try {
    // 1. Cargar la metadata de categorías en _categoriesMeta
    console.log("\n📁 Cargando metadata de categorías en _categoriesMeta...");
    for (const categoryDef of categoryDefinitions) {
      await db.collection('_categoriesMeta').doc(categoryDef.id).set({
        id: categoryDef.id,
        displayName: categoryDef.displayName,
        icon: categoryDef.icon,
        order: categoryDef.order,
      });
      console.log(`   ✅ Metadata cargada: ${categoryDef.displayName} (order: ${categoryDef.order})`);
    }
    console.log("✅ Metadata de categorías cargada con éxito!\n");

    // 2. Cargar los ítems del menú en sus colecciones respectivas
    let totalItems = 0;
    
    for (const categoryId in menuData) {
      const categoryItems = menuData[categoryId];
      const categoryDef = categoryDefinitions.find(c => c.id === categoryId);
      const displayName = categoryDef ? categoryDef.displayName : categoryId;
      
      console.log(`\n📁 Cargando categoría: ${displayName} (${categoryItems.length} items)`);
      console.log(`   Colección: ${categoryId}`);

      for (let i = 0; i < categoryItems.length; i++) {
        const item = categoryItems[i];
        if (!item.orden) {
          item.orden = i + 1;
        }
        await db.collection(categoryId).add(item);
        totalItems++;
        process.stdout.write(`   Cargado: ${item.nombre}\r`);
      }
      console.log(`   ✅ ${categoryItems.length} items cargados correctamente`);
    }
    
    console.log(`\n🎉 ¡Carga de datos del menú completada con éxito!`);
    console.log(`📊 Total de items cargados: ${totalItems}`);
    console.log(`📊 Total de categorías: ${categoryDefinitions.length}`);
    return true;
  } catch (error) {
    console.error("\n❌ Error al cargar datos del menú:", error);
    return false;
  }
}

// Función principal
async function main() {
  console.log('='.repeat(60));
  console.log('🍽️  INICIALIZACIÓN DEL MENÚ DIGITAL GIOVANINI');
  console.log('='.repeat(60));
  
  // Paso 1: Crear usuario admin
  const adminCreated = await createAdminUser();
  if (!adminCreated) {
    console.error('\n❌ No se pudo crear el usuario administrador. Abortando.');
    process.exit(1);
  }
  
  // Paso 2: Cargar datos del menú
  const dataLoaded = await uploadMenuData();
  if (!dataLoaded) {
    console.error('\n❌ No se pudieron cargar los datos del menú. Abortando.');
    process.exit(1);
  }
  
  console.log('\n' + '='.repeat(60));
  console.log('✅ INICIALIZACIÓN COMPLETADA CON ÉXITO');
  console.log('='.repeat(60));
  console.log('\n📝 CREDENCIALES DE ACCESO:');
  console.log('   Email: admin@admin.com');
  console.log('   Password: 123456');
  console.log('\n💡 Próximos pasos:');
  console.log('   1. Despliega el admin: firebase deploy --only hosting');
  console.log('   2. Accede a la URL proporcionada');
  console.log('   3. Inicia sesión con las credenciales de arriba');
  console.log('   4. Todas las 19 categorías están cargadas con orden editable');
  console.log('\n');
  
  process.exit(0);
}

main();
