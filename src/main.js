import './style.scss';

function getCart() {
  const cart = localStorage.getItem('cart');
  return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  updateButtons();
}

function updateCartCount() {
  const cart = getCart();
  const count = cart.length;
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = count;
  });
}

function updateButtons() {
  const cart = getCart();
  document.querySelectorAll('.basket-add').forEach(button => {
    const card = button.closest('.card');
    const productId = card ? card.dataset.id : null;

    if (productId && cart.includes(productId)) {
      button.textContent = '✓ В КОРЗИНЕ';
      button.classList.add('in-cart');
    } else {
      button.textContent = 'В КОРЗИНЕ';
      button.classList.remove('in-cart');
    }
  });
}

function addToCart(productId) {
  const cart = getCart();
  if (!cart.includes(productId)) {
    cart.push(productId);
    saveCart(cart);
  }
}

function clearCart() {
  localStorage.setItem('cart', '[]');
  updateCartCount();
  updateButtons();
}

function makeDraggable(container) {
  let isDown = false;
  let startX;
  let scrollLeft;
  let momentumId = null;

  container.style.scrollBehavior = 'smooth';

  const handleMouseMove = (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX || (e.touches && e.touches[0] ? e.touches[0].pageX : 0);
    const walk = (x - startX) * 2;
    container.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    isDown = false;
    container.classList.remove('dragging');
    container.style.cursor = 'grab';
    container.style.userSelect = '';
    container.style.scrollBehavior = 'auto';
    clearTimeout(momentumId);
    momentumId = setTimeout(() => {
      container.style.scrollBehavior = 'smooth';
    }, 100);
  };

  const handleMouseDown = (e) => {
    isDown = true;
    startX = (e.pageX || (e.touches && e.touches[0] ? e.touches[0].pageX : 0)) - container.offsetLeft;
    scrollLeft = container.scrollLeft;
    container.classList.add('dragging');
    container.style.cursor = 'grabbing';
    container.style.userSelect = 'none';
    container.style.scrollBehavior = 'auto';
  };

  container.addEventListener('mousedown', handleMouseDown);
  container.addEventListener('mousemove', handleMouseMove);
  container.addEventListener('mouseup', handleMouseUp);
  container.addEventListener('mouseleave', handleMouseUp);

  container.addEventListener('touchstart', handleMouseDown);
  container.addEventListener('touchmove', handleMouseMove);
  container.addEventListener('touchend', handleMouseUp);
  container.addEventListener('touchcancel', handleMouseUp);

  container.style.cursor = 'grab';
}

function initCart() {
  updateCartCount();
  updateButtons();

  document.addEventListener('click', function(e) {
    if (e.target.classList.contains('basket-add')) {
      e.preventDefault();
      const card = e.target.closest('.card');
      const productId = card ? card.dataset.id : null;
      if (productId) {
        addToCart(productId);
      }
    }

    if (e.target.closest('.clear-cart')) {
      e.preventDefault();
      if (confirm('Вы уверены, что хотите очистить корзину?')) {
        clearCart();
      }
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initCart();

  const sliderContainer = document.querySelector('.slider-container');
  const productsContainer = document.querySelector('.products-container');

  if (sliderContainer) makeDraggable(sliderContainer);
  if (productsContainer) makeDraggable(productsContainer);
});