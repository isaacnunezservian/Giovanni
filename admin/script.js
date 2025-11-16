// admin/script.js
import { auth, db } from './firebase-config.js';
import { 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { 
  collection, 
  getDocs, 
  doc, 
  updateDoc, 
  addDoc, 
  deleteDoc, 
  query, 
  orderBy 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// ===================================
// CONFIGURACIÓN DE CATEGORÍAS
// ===================================
// Las categorías ahora se cargarán dinámicamente desde Firestore (_categoriesMeta)
// Esta constante ya no se usa para renderizar, pero se mantiene para referencia
const CATEGORIES_DEPRECATED = [
  { 
    id: 'promociones-especiales', 
    name: 'Promociones Especiales', 
    emoji: '🎉' 
  },
  { 
    id: 'combos', 
    name: 'Combos', 
    emoji: '☕' 
  },
  { 
    id: 'sandwiches', 
    name: 'Sandwiches', 
    emoji: '🥪' 
  },
  { 
    id: 'avocado-toast', 
    name: 'Avocado Toast', 
    emoji: '🥑' 
  },
  { 
    id: 'ensaladas-saludable', 
    name: 'Ensaladas & Saludable', 
    emoji: '🥗' 
  },
  { 
    id: 'brunch-para-compartir', 
    name: 'Brunch Para Compartir', 
    emoji: '🍽️' 
  }
];

// ===================================
// ELEMENTOS DEL DOM
// ===================================
const loginScreen = document.getElementById('loginScreen');
const dashboardScreen = document.getElementById('dashboardScreen');
const loginForm = document.getElementById('loginForm');
const loginBtn = document.getElementById('loginBtn');
const loginError = document.getElementById('loginError');
const logoutBtn = document.getElementById('logoutBtn');
const loadingMenu = document.getElementById('loadingMenu');
const categoriesContainer = document.getElementById('categoriesContainer');
const addItemModal = document.getElementById('addItemModal');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const addItemForm = document.getElementById('addItemForm');
const cancelAddBtn = document.getElementById('cancelAddBtn');
const addItemError = document.getElementById('addItemError');
const toastContainer = document.getElementById('toastContainer');

// Variable global para almacenar la categoría seleccionada al agregar item
let currentCategoryId = null;

// ===================================
// AUTENTICACIÓN
// ===================================

// Observador de estado de autenticación
onAuthStateChanged(auth, (user) => {
  if (user) {
    // Usuario autenticado
    showDashboard();
    loadMenu();
  } else {
    // Usuario no autenticado
    showLogin();
  }
});

// Login
loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  
  setLoading(loginBtn, true);
  hideError(loginError);
  
  try {
    await signInWithEmailAndPassword(auth, email, password);
    showToast('¡Bienvenido!', 'success');
  } catch (error) {
    console.error('Error en login:', error);
    let errorMessage = 'Error al iniciar sesión. Verifica tus credenciales.';
    
    if (error.code === 'auth/invalid-credential') {
      errorMessage = 'Email o contraseña incorrectos.';
    } else if (error.code === 'auth/user-not-found') {
      errorMessage = 'Usuario no encontrado.';
    } else if (error.code === 'auth/wrong-password') {
      errorMessage = 'Contraseña incorrecta.';
    } else if (error.code === 'auth/too-many-requests') {
      errorMessage = 'Demasiados intentos fallidos. Intenta más tarde.';
    }
    
    showError(loginError, errorMessage);
  } finally {
    setLoading(loginBtn, false);
  }
});

// Logout
logoutBtn.addEventListener('click', async () => {
  try {
    await signOut(auth);
    showToast('Sesión cerrada correctamente', 'success');
  } catch (error) {
    console.error('Error en logout:', error);
    showToast('Error al cerrar sesión', 'error');
  }
});

// ===================================
// CARGAR MENÚ
// ===================================
async function loadMenu() {
  loadingMenu.classList.remove('hidden');
  categoriesContainer.classList.add('hidden');
  categoriesContainer.innerHTML = '';
  
  try {
    // 1. Cargar categorías desde _categoriesMeta, ordenadas por 'order'
    const categories = await loadCategoriesMetadata();
    
    // 2. Para cada categoría, cargar sus items
    for (const category of categories) {
      const items = await loadCategoryItems(category.id);
      renderCategory(category, items);
    }
    
    loadingMenu.classList.add('hidden');
    categoriesContainer.classList.remove('hidden');
  } catch (error) {
    console.error('Error al cargar menú:', error);
    showToast('Error al cargar el menú', 'error');
    loadingMenu.innerHTML = '<p style="color: var(--color-error);">Error al cargar el menú. Recarga la página.</p>';
  }
}

async function loadCategoriesMetadata() {
  const q = query(collection(db, '_categoriesMeta'), orderBy('order'));
  const querySnapshot = await getDocs(q);
  
  return querySnapshot.docs.map(doc => ({
    id: doc.data().id,
    name: doc.data().displayName,
    emoji: doc.data().icon,
    order: doc.data().order
  }));
}

async function loadCategoryItems(categoryId) {
  const q = query(collection(db, categoryId), orderBy('orden'));
  const querySnapshot = await getDocs(q);
  
  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    categoryId: categoryId,
    ...doc.data()
  }));
}

// ===================================
// RENDERIZAR CATEGORÍAS E ITEMS
// ===================================
function renderCategory(category, items) {
  const categorySection = document.createElement('div');
  categorySection.className = 'category-section';
  categorySection.id = `category-${category.id}`;
  
  categorySection.innerHTML = `
    <div class="category-header">
      <div class="category-title-group">
        <h2 class="category-title">
          <span class="category-emoji">${category.emoji}</span>
          ${category.name}
        </h2>
        <div class="category-order-container">
          <span class="category-order-label">Orden:</span>
          <span class="category-order-display" data-category-id="${category.id}" data-order="${category.order}">
            ${category.order}
          </span>
        </div>
      </div>
      <button class="btn-add-item" data-category="${category.id}">
        + Agregar Item
      </button>
    </div>
    <div class="items-grid" id="items-${category.id}">
      ${items.length === 0 ? '<p style="color: var(--color-text-light);">No hay items en esta categoría.</p>' : ''}
    </div>
  `;
  
  categoriesContainer.appendChild(categorySection);
  
  // Renderizar items
  const itemsGrid = document.getElementById(`items-${category.id}`);
  items.forEach(item => {
    renderItem(item, itemsGrid);
  });
  
  // Event listener para editar orden de categoría
  const orderDisplay = categorySection.querySelector('.category-order-display');
  orderDisplay.addEventListener('click', () => enableCategoryOrderEdit(orderDisplay));
  
  // Event listener para botón "Agregar Item"
  const addBtn = categorySection.querySelector('.btn-add-item');
  addBtn.addEventListener('click', () => openAddItemModal(category));
}

function renderItem(item, container) {
  const itemCard = document.createElement('div');
  itemCard.className = 'menu-item';
  itemCard.id = `item-${item.id}`;
  
  itemCard.innerHTML = `
    <div class="item-header">
      <h3 class="item-nombre">${item.nombre}</h3>
      <p class="item-descripcion">${item.descripcion || ''}</p>
    </div>
    <div class="item-footer">
      <div class="item-precio-container">
        <span class="item-precio-display" data-item-id="${item.id}" data-category-id="${item.categoryId}" data-precio="${item.precio}">
          $${formatPrice(item.precio)}
        </span>
      </div>
      <button class="btn-delete" data-item-id="${item.id}" data-category-id="${item.categoryId}" data-item-name="${item.nombre}">
        Eliminar
      </button>
    </div>
  `;
  
  container.appendChild(itemCard);
  
  // Event listeners
  const precioDisplay = itemCard.querySelector('.item-precio-display');
  precioDisplay.addEventListener('click', () => enablePriceEdit(precioDisplay));
  
  const deleteBtn = itemCard.querySelector('.btn-delete');
  deleteBtn.addEventListener('click', () => deleteItem(deleteBtn));
}

// ===================================
// EDITAR PRECIO INLINE
// ===================================
function enablePriceEdit(precioElement) {
  const itemId = precioElement.dataset.itemId;
  const categoryId = precioElement.dataset.categoryId;
  const currentPrice = parseInt(precioElement.dataset.precio);
  
  const input = document.createElement('input');
  input.type = 'number';
  input.className = 'item-precio-edit';
  input.value = currentPrice;
  input.min = '0';
  input.step = '100';
  
  const container = precioElement.parentElement;
  container.replaceChild(input, precioElement);
  input.focus();
  input.select();
  
  const savePrice = async () => {
    const newPrice = parseInt(input.value);
    
    if (isNaN(newPrice) || newPrice < 0) {
      showToast('Precio inválido', 'error');
      container.replaceChild(precioElement, input);
      return;
    }
    
    if (newPrice === currentPrice) {
      container.replaceChild(precioElement, input);
      return;
    }
    
    try {
      await updateDoc(doc(db, categoryId, itemId), {
        precio: newPrice
      });
      
      precioElement.textContent = `$${formatPrice(newPrice)}`;
      precioElement.dataset.precio = newPrice;
      container.replaceChild(precioElement, input);
      
      showToast('Precio actualizado correctamente', 'success');
    } catch (error) {
      console.error('Error al actualizar precio:', error);
      showToast('Error al actualizar precio', 'error');
      container.replaceChild(precioElement, input);
    }
  };
  
  input.addEventListener('blur', savePrice);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      input.blur();
    } else if (e.key === 'Escape') {
      container.replaceChild(precioElement, input);
    }
  });
}

// ===================================
// EDITAR ORDEN DE CATEGORÍA INLINE
// ===================================
function enableCategoryOrderEdit(orderElement) {
  const categoryId = orderElement.dataset.categoryId;
  const currentOrder = parseInt(orderElement.dataset.order);
  
  const input = document.createElement('input');
  input.type = 'number';
  input.className = 'category-order-edit';
  input.value = currentOrder;
  input.min = '1';
  input.step = '1';
  
  const container = orderElement.parentElement;
  container.replaceChild(input, orderElement);
  input.focus();
  input.select();
  
  const saveOrder = async () => {
    const newOrder = parseInt(input.value);
    
    if (isNaN(newOrder) || newOrder < 1) {
      showToast('Orden inválido', 'error');
      container.replaceChild(orderElement, input);
      return;
    }
    
    if (newOrder === currentOrder) {
      container.replaceChild(orderElement, input);
      return;
    }
    
    try {
      await updateDoc(doc(db, '_categoriesMeta', categoryId), {
        order: newOrder
      });
      
      orderElement.textContent = newOrder;
      orderElement.dataset.order = newOrder;
      container.replaceChild(orderElement, input);
      
      showToast('Orden actualizado correctamente. Recargando menú...', 'success');
      
      // Recargar el menú completo para reflejar el nuevo orden
      setTimeout(() => {
        loadMenu();
      }, 1000);
    } catch (error) {
      console.error('Error al actualizar orden:', error);
      showToast('Error al actualizar orden', 'error');
      container.replaceChild(orderElement, input);
    }
  };
  
  input.addEventListener('blur', saveOrder);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      input.blur();
    } else if (e.key === 'Escape') {
      container.replaceChild(orderElement, input);
    }
  });
}

// ===================================
// AGREGAR ITEM
// ===================================
function openAddItemModal(category) {
  currentCategoryId = category.id;
  document.getElementById('modalTitle').textContent = `Agregar Item - ${category.name}`;
  document.getElementById('itemCategoria').value = category.id;
  addItemForm.reset();
  hideError(addItemError);
  addItemModal.classList.remove('hidden');
}

function closeAddItemModal() {
  addItemModal.classList.add('hidden');
  currentCategoryId = null;
}

modalOverlay.addEventListener('click', closeAddItemModal);
modalClose.addEventListener('click', closeAddItemModal);
cancelAddBtn.addEventListener('click', closeAddItemModal);

addItemForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const nombre = document.getElementById('itemNombre').value.trim();
  const descripcion = document.getElementById('itemDescripcion').value.trim();
  const precio = parseInt(document.getElementById('itemPrecio').value);
  
  if (!nombre || isNaN(precio) || precio < 0) {
    showError(addItemError, 'Por favor completa todos los campos requeridos correctamente.');
    return;
  }
  
  const saveBtn = document.getElementById('saveItemBtn');
  setLoading(saveBtn, true);
  hideError(addItemError);
  
  try {
    // Obtener el máximo orden actual
    const items = await loadCategoryItems(currentCategoryId);
    const maxOrden = items.length > 0 ? Math.max(...items.map(item => item.orden || 0)) : 0;
    
    const newItem = {
      nombre,
      descripcion,
      precio,
      orden: maxOrden + 1
    };
    
    const docRef = await addDoc(collection(db, currentCategoryId), newItem);
    
    showToast('Item agregado correctamente', 'success');
    closeAddItemModal();
    
    // Agregar el item al DOM
    const category = CATEGORIES.find(cat => cat.id === currentCategoryId);
    const itemsGrid = document.getElementById(`items-${currentCategoryId}`);
    
    // Si era el primer item, eliminar el mensaje de "no hay items"
    if (items.length === 0) {
      itemsGrid.innerHTML = '';
    }
    
    renderItem({ id: docRef.id, categoryId: currentCategoryId, ...newItem }, itemsGrid);
    
  } catch (error) {
    console.error('Error al agregar item:', error);
    showError(addItemError, 'Error al agregar el item. Intenta nuevamente.');
  } finally {
    setLoading(saveBtn, false);
  }
});

// ===================================
// ELIMINAR ITEM
// ===================================
function deleteItem(deleteBtn) {
  const itemId = deleteBtn.dataset.itemId;
  const categoryId = deleteBtn.dataset.categoryId;
  const itemName = deleteBtn.dataset.itemName;
  
  const confirmed = confirm(`¿Estás seguro de que quieres eliminar "${itemName}"?\n\nEsta acción no se puede deshacer.`);
  
  if (!confirmed) return;
  
  deleteBtn.disabled = true;
  deleteBtn.textContent = 'Eliminando...';
  
  deleteDoc(doc(db, categoryId, itemId))
    .then(() => {
      showToast('Item eliminado correctamente', 'success');
      const itemCard = document.getElementById(`item-${itemId}`);
      itemCard.style.opacity = '0';
      itemCard.style.transform = 'scale(0.9)';
      setTimeout(() => itemCard.remove(), 300);
    })
    .catch((error) => {
      console.error('Error al eliminar item:', error);
      showToast('Error al eliminar item', 'error');
      deleteBtn.disabled = false;
      deleteBtn.textContent = 'Eliminar';
    });
}

// ===================================
// UTILIDADES UI
// ===================================
function showLogin() {
  loginScreen.classList.add('active');
  dashboardScreen.classList.remove('active');
}

function showDashboard() {
  loginScreen.classList.remove('active');
  dashboardScreen.classList.add('active');
}

function setLoading(button, isLoading) {
  const btnText = button.querySelector('.btn-text');
  const btnLoader = button.querySelector('.btn-loader');
  
  if (isLoading) {
    button.disabled = true;
    btnText.classList.add('hidden');
    btnLoader.classList.remove('hidden');
  } else {
    button.disabled = false;
    btnText.classList.remove('hidden');
    btnLoader.classList.add('hidden');
  }
}

function showError(element, message) {
  element.textContent = message;
  element.classList.remove('hidden');
}

function hideError(element) {
  element.classList.add('hidden');
  element.textContent = '';
}

function formatPrice(price) {
  return new Intl.NumberFormat('es-AR').format(price);
}

function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast ${type === 'error' ? 'toast-error' : ''}`;
  
  const icon = type === 'success' ? '✓' : '✕';
  
  toast.innerHTML = `
    <span class="toast-icon">${icon}</span>
    <span class="toast-message">${message}</span>
    <button class="toast-close">&times;</button>
  `;
  
  toastContainer.appendChild(toast);
  
  const closeBtn = toast.querySelector('.toast-close');
  closeBtn.addEventListener('click', () => removeToast(toast));
  
  setTimeout(() => removeToast(toast), 5000);
}

function removeToast(toast) {
  toast.style.opacity = '0';
  toast.style.transform = 'translateX(100%)';
  setTimeout(() => toast.remove(), 300);
}
