# 🚀 INICIO RÁPIDO - Panel Admin Giovanini

## ⚡ 5 Pasos para Tener Todo Funcionando

### 1️⃣ Descargar Credenciales de Firebase

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Selecciona tu proyecto: **digital-menu-4e904**
3. **Project settings** (⚙️) → **Service accounts** → **Generate new private key**
4. Guarda el archivo JSON como `serviceAccountKey.json` en la raíz de este proyecto

### 2️⃣ Obtener API Key y App ID

1. En Firebase Console: **Project settings** → **General** → **Your apps**
2. Si no hay app web: Click en **</>** (Web) → Registra app "Admin Panel"
3. Copia `apiKey` y `appId`
4. Pégalos en `admin/firebase-config.js`

### 3️⃣ Instalar e Inicializar

```bash
npm install
npm run init-data
```

Esto crea el usuario admin y carga los 50 items del menú.

### 4️⃣ Desplegar

```bash
firebase login
firebase deploy
```

### 5️⃣ Acceder

URL: `https://digital-menu-4e904.web.app`

**Credenciales**:
- Email: `admin@giovanini.com`
- Password: `Giovanini2025!`

---

## 📖 Documentación Completa

- **[README.md](README.md)** - Guía completa con troubleshooting
- **[INTEGRACION-NEXTJS.md](INTEGRACION-NEXTJS.md)** - Conectar con tu sitio web

---

## 🆘 Ayuda Rápida

**Error: serviceAccountKey.json no encontrado**
→ Asegúrate de haberlo descargado y renombrado correctamente

**Login no funciona**
→ Verifica apiKey y appId en `admin/firebase-config.js`

**Items no cargan**
→ Ejecuta `npm run init-data` de nuevo

---

✅ **¡Listo! Ahora puedes editar tu menú.**
