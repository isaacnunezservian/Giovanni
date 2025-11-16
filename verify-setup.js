// verify-setup.js
// Script simple para verificar que la estructura del menú esté correcta

const admin = require('firebase-admin');

// Inicializar Firebase Admin
const serviceAccount = require('./serviceAccountKey.json');
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

async function verifySetup() {
  console.log('\n🔍 VERIFICANDO CONFIGURACIÓN DEL MENÚ GIOVANINI\n');
  console.log('='.repeat(60));
  
  let errors = 0;
  let warnings = 0;
  
  try {
    // 1. Verificar colección _categoriesMeta
    console.log('\n📁 Verificando colección _categoriesMeta...');
    const categoriesSnapshot = await db.collection('_categoriesMeta').get();
    
    if (categoriesSnapshot.empty) {
      console.log('❌ ERROR: La colección _categoriesMeta está vacía');
      console.log('   → Ejecuta: npm run init-data');
      errors++;
    } else {
      console.log(`✅ Colección _categoriesMeta encontrada: ${categoriesSnapshot.size} categorías`);
      
      if (categoriesSnapshot.size !== 19) {
        console.log(`⚠️  ADVERTENCIA: Se esperaban 19 categorías, encontradas ${categoriesSnapshot.size}`);
        warnings++;
      }
      
      // Verificar estructura de cada categoría
      console.log('\n📋 Categorías encontradas:');
      const categories = [];
      categoriesSnapshot.forEach(doc => {
        const data = doc.data();
        categories.push(data);
        
        // Validar campos requeridos
        if (!data.id || !data.displayName || !data.icon || data.order === undefined) {
          console.log(`❌ ERROR: Categoría ${doc.id} tiene campos faltantes`);
          errors++;
        } else {
          console.log(`   ${data.order}. ${data.icon} ${data.displayName} (${data.id})`);
        }
      });
      
      // Ordenar y verificar secuencia de order
      categories.sort((a, b) => a.order - b.order);
      for (let i = 0; i < categories.length; i++) {
        if (categories[i].order !== i + 1) {
          console.log(`⚠️  ADVERTENCIA: Categoría "${categories[i].displayName}" tiene order=${categories[i].order}, se esperaba ${i + 1}`);
          warnings++;
        }
      }
    }
    
    // 2. Verificar colecciones de ítems
    console.log('\n📦 Verificando colecciones de ítems...');
    const expectedCollections = [
      'promociones-especiales',
      'combos',
      'sandwiches',
      'avocado-toast',
      'ensaladas-saludable',
      'brunch-para-compartir',
      'cafeteria-cafe-de-especialidad',
      'cafeteria-nuevos-ingresos',
      'cafeteria-cafe-especial',
      'pasteleria',
      'tortas',
      'alfajores',
      'sundaes',
      'jugos-naturales',
      'batidos',
      'licuados',
      'bebidas-sin-alcohol',
      'cervezas',
      'latas'
    ];
    
    let totalItems = 0;
    for (const collectionId of expectedCollections) {
      const snapshot = await db.collection(collectionId).get();
      if (snapshot.empty) {
        console.log(`❌ ERROR: Colección ${collectionId} está vacía`);
        errors++;
      } else {
        totalItems += snapshot.size;
        console.log(`   ✅ ${collectionId}: ${snapshot.size} items`);
        
        // Verificar estructura de items
        let hasOrdenField = true;
        snapshot.forEach(doc => {
          const data = doc.data();
          if (!data.nombre || data.precio === undefined || data.orden === undefined) {
            console.log(`   ❌ ERROR: Item ${doc.id} en ${collectionId} tiene campos faltantes`);
            errors++;
          }
          if (data.orden === undefined) {
            hasOrdenField = false;
          }
        });
        
        if (!hasOrdenField) {
          console.log(`   ⚠️  ADVERTENCIA: Algunos items en ${collectionId} no tienen campo 'orden'`);
          warnings++;
        }
      }
    }
    
    console.log(`\n📊 Total de items en el menú: ${totalItems}`);
    
    // 3. Verificar usuario admin
    console.log('\n👤 Verificando usuario administrador...');
    try {
      const userRecord = await admin.auth().getUserByEmail('admin@admin.com');
      console.log(`✅ Usuario administrador encontrado: ${userRecord.email}`);
    } catch (error) {
      if (error.code === 'auth/user-not-found') {
        console.log('❌ ERROR: Usuario administrador no encontrado');
        console.log('   → Ejecuta: npm run init-data');
        errors++;
      } else {
        throw error;
      }
    }
    
    // Resumen final
    console.log('\n' + '='.repeat(60));
    if (errors === 0 && warnings === 0) {
      console.log('✅ VERIFICACIÓN COMPLETADA: Todo está correcto!');
      console.log('\n💡 Próximo paso: firebase deploy');
    } else if (errors === 0) {
      console.log(`⚠️  VERIFICACIÓN COMPLETADA: ${warnings} advertencia(s) encontrada(s)`);
      console.log('\n💡 El sistema debería funcionar, pero revisa las advertencias.');
    } else {
      console.log(`❌ VERIFICACIÓN FALLIDA: ${errors} error(es) y ${warnings} advertencia(s)`);
      console.log('\n💡 Corrige los errores antes de desplegar.');
    }
    console.log('='.repeat(60) + '\n');
    
    process.exit(errors > 0 ? 1 : 0);
    
  } catch (error) {
    console.error('\n❌ ERROR FATAL:', error);
    console.log('\n💡 Asegúrate de que:');
    console.log('   1. El archivo serviceAccountKey.json existe');
    console.log('   2. Firebase está configurado correctamente');
    console.log('   3. Tienes permisos de acceso a Firestore');
    process.exit(1);
  }
}

verifySetup();
