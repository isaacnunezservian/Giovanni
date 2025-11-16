# ✅ Checklist de Implementación

Usa este checklist para asegurarte de que todo está configurado correctamente.

---

## 📋 Pre-requisitos

- [ ] Node.js instalado (v14 o superior)
- [ ] Firebase CLI instalado globalmente (`npm install -g firebase-tools`)
- [ ] Cuenta de Firebase con acceso al proyecto `digital-menu-4e904`
- [ ] Archivo `serviceAccountKey.json` descargado y en la raíz del proyecto

---

## 🔧 Configuración Inicial

- [ ] `npm install` ejecutado sin errores
- [ ] Firebase login completado (`firebase login`)
- [ ] Proyecto Firebase seleccionado (`firebase use digital-menu-4e904`)

---

## 📊 Inicialización de Datos

- [ ] `npm run init-data` ejecutado sin errores
- [ ] Usuario administrador creado (admin@admin.com)
- [ ] Mensaje de éxito: "✅ INICIALIZACIÓN COMPLETADA CON ÉXITO"
- [ ] `npm run verify` muestra "✅ VERIFICACIÓN COMPLETADA: Todo está correcto!"

---

## 🔐 Firestore

### Colecciones Creadas

- [ ] Colección `_categoriesMeta` existe con 19 documentos
- [ ] Colección `promociones-especiales` existe con items
- [ ] Colección `combos` existe con items
- [ ] Colección `sandwiches` existe con items
- [ ] Colección `avocado-toast` existe con items
- [ ] Colección `ensaladas-saludable` existe con items
- [ ] Colección `brunch-para-compartir` existe con items
- [ ] Colección `cafeteria-cafe-de-especialidad` existe con items
- [ ] Colección `cafeteria-nuevos-ingresos` existe con items
- [ ] Colección `cafeteria-cafe-especial` existe con items
- [ ] Colección `pasteleria` existe con items
- [ ] Colección `tortas` existe con items
- [ ] Colección `alfajores` existe con items
- [ ] Colección `sundaes` existe con items
- [ ] Colección `jugos-naturales` existe con items
- [ ] Colección `batidos` existe con items
- [ ] Colección `licuados` existe con items
- [ ] Colección `bebidas-sin-alcohol` existe con items
- [ ] Colección `cervezas` existe con items
- [ ] Colección `latas` existe con items

### Reglas de Seguridad

- [ ] Reglas de Firestore actualizadas con `_categoriesMeta`
- [ ] `firebase deploy --only firestore:rules` ejecutado exitosamente
- [ ] Lectura pública habilitada para `_categoriesMeta`
- [ ] Actualización de `order` permitida solo para usuarios autenticados

---

## 🚀 Despliegue

- [ ] `firebase deploy --only hosting` ejecutado sin errores
- [ ] URL de hosting funciona: `https://digital-menu-4e904.web.app`
- [ ] No hay errores 404 o 500

---

## 👤 Autenticación

- [ ] Usuario admin existe en Firebase Authentication
- [ ] Email: `admin@admin.com`
- [ ] Password: `123456` funciona
- [ ] Login exitoso desde el panel

---

## 🎨 Panel de Administración

### Pantalla de Login

- [ ] Página de login carga correctamente
- [ ] Formulario de login visible
- [ ] Login exitoso con credenciales correctas
- [ ] Redirige al dashboard después del login

### Dashboard Principal

- [ ] Dashboard carga sin errores
- [ ] 19 categorías visibles
- [ ] Categorías en el orden correcto
- [ ] Cada categoría muestra su emoji e icono
- [ ] Badge amarillo con el orden visible en cada categoría

### Funcionalidad de Categorías

#### Visualización
- [ ] Todas las categorías se cargan desde `_categoriesMeta`
- [ ] Categorías ordenadas por el campo `order`
- [ ] Nombres y emojis correctos

#### Edición de Orden
- [ ] Click en el número de orden abre input editable
- [ ] Input se enfoca automáticamente
- [ ] Valor actual se selecciona
- [ ] Enter guarda el cambio
- [ ] Escape cancela la edición
- [ ] Click fuera del input guarda el cambio
- [ ] Toast de éxito aparece después de guardar
- [ ] Menú se recarga automáticamente
- [ ] Nuevo orden se refleja correctamente

### Funcionalidad de Items

#### Visualización
- [ ] Items de cada categoría se muestran correctamente
- [ ] Items ordenados por campo `orden`
- [ ] Nombre, descripción y precio visibles

#### Edición de Precio
- [ ] Click en precio abre input editable
- [ ] Edición y guardado funcionan
- [ ] Toast de éxito aparece
- [ ] Precio actualizado visible inmediatamente

#### Agregar Item
- [ ] Botón "+ Agregar Item" visible en cada categoría
- [ ] Modal se abre al hacer click
- [ ] Formulario tiene campos: nombre, descripción, precio
- [ ] Validación funciona (campos requeridos)
- [ ] Item se agrega correctamente
- [ ] Item aparece en la lista inmediatamente
- [ ] Toast de éxito aparece

#### Eliminar Item
- [ ] Botón "Eliminar" visible en cada item
- [ ] Confirmación antes de eliminar
- [ ] Item se elimina de Firestore
- [ ] Item desaparece de la UI con animación
- [ ] Toast de éxito aparece

### Logout

- [ ] Botón "Cerrar Sesión" visible
- [ ] Click cierra sesión correctamente
- [ ] Redirige a pantalla de login

---

## 🌐 Integración Next.js (Opcional)

- [ ] `lib/firebaseClient.js` actualizado con nuevo código
- [ ] `getMenuData()` usa `_categoriesMeta`
- [ ] Componente de menú actualizado
- [ ] `export const revalidate = 60` configurado
- [ ] Build exitoso (`npm run build`)
- [ ] Deploy a Netlify exitoso
- [ ] Menú se muestra correctamente en el sitio
- [ ] 19 categorías visibles
- [ ] Orden de categorías correcto
- [ ] Cambios en admin se reflejan en el sitio (después de revalidación)

---

## 🧪 Pruebas de Funcionalidad

### Prueba 1: Cambiar Orden de Categoría
- [ ] Login en admin panel
- [ ] Identificar categoría "CAFÉ DE ESPECIALIDAD" (orden actual: 7)
- [ ] Click en el número de orden
- [ ] Cambiar a 3
- [ ] Presionar Enter
- [ ] Verificar toast de éxito
- [ ] Esperar recarga automática
- [ ] Verificar que "CAFÉ DE ESPECIALIDAD" ahora está en posición 3
- [ ] Recargar página manualmente
- [ ] Verificar que el orden persiste

### Prueba 2: Editar Precio de Item
- [ ] Seleccionar un item cualquiera
- [ ] Click en su precio
- [ ] Cambiar el valor
- [ ] Presionar Enter
- [ ] Verificar toast de éxito
- [ ] Verificar que el precio actualizado es visible
- [ ] Recargar página
- [ ] Verificar que el cambio persiste

### Prueba 3: Agregar Nuevo Item
- [ ] Seleccionar categoría "Combos"
- [ ] Click en "+ Agregar Item"
- [ ] Llenar formulario:
  - Nombre: "Prueba Combo"
  - Descripción: "Item de prueba"
  - Precio: 5000
- [ ] Click en "Guardar Item"
- [ ] Verificar toast de éxito
- [ ] Verificar que el item aparece en la lista
- [ ] Recargar página
- [ ] Verificar que el item persiste

### Prueba 4: Eliminar Item
- [ ] Usar el item "Prueba Combo" creado anteriormente
- [ ] Click en botón "Eliminar"
- [ ] Confirmar en el diálogo
- [ ] Verificar toast de éxito
- [ ] Verificar que el item desaparece
- [ ] Recargar página
- [ ] Verificar que el item no existe

### Prueba 5: Persistencia de Datos
- [ ] Cerrar sesión
- [ ] Cerrar navegador
- [ ] Abrir navegador de nuevo
- [ ] Login en admin panel
- [ ] Verificar que todos los cambios anteriores persisten

---

## 📱 Pruebas de Responsive

- [ ] Admin panel funciona en desktop (1920x1080)
- [ ] Admin panel funciona en laptop (1366x768)
- [ ] Admin panel funciona en tablet (768x1024)
- [ ] Admin panel funciona en móvil (375x667)
- [ ] Edición de orden funciona en móvil
- [ ] Edición de precio funciona en móvil

---

## 🔍 Verificación de Consola

- [ ] No hay errores en la consola del navegador (F12)
- [ ] No hay warnings críticos
- [ ] Requests a Firebase exitosos (Network tab)

---

## 📊 Estadísticas Finales

Completa estos números después de verificar:

- Total de categorías en `_categoriesMeta`: _____ (esperado: 19)
- Total de items en el menú: _____ (esperado: ~130)
- Usuario admin existe: _____ (esperado: Sí)
- Tiempo total de implementación: _____ minutos

---

## 🎉 Completado

- [ ] ✅ Todos los checkboxes anteriores están marcados
- [ ] ✅ Sistema funcionando sin errores
- [ ] ✅ Listo para producción
- [ ] ✅ Documentación leída y entendida

---

## 📝 Notas

Usa este espacio para notas adicionales, problemas encontrados y soluciones:

```
[Tus notas aquí]




```

---

**Fecha de implementación**: _______________  
**Implementado por**: _______________  
**Versión**: 2.0 (Con sistema de ordenamiento de categorías)

---

## 🆘 Si algo falló...

1. **Ejecuta el script de verificación**:
   ```bash
   npm run verify
   ```

2. **Revisa los logs**:
   ```bash
   firebase functions:log
   ```

3. **Re-inicializa si es necesario**:
   ```bash
   npm run init-data
   firebase deploy
   ```

4. **Consulta la documentación**:
   - `RESUMEN-CAMBIOS.md` - Qué cambió
   - `GUIA-RAPIDA.md` - Paso a paso
   - `README.md` - Documentación completa

---

✅ **¡Sistema de menú Giovanini completamente funcional!**
