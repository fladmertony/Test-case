import './style.scss';

import $ from 'jquery';
import 'slick-carousel/slick/slick.min.js';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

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
      button.textContent = 'В КОРЗИНУ';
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

function onSliderChange() {
  setTimeout(updateButtons, 300);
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

// === ГЛАВНОЕ ИЗМЕНЕНИЕ: ПРОВЕРКА ПЕРЕД ИНИЦИАЛИЗАЦИЕЙ ===
document.addEventListener('DOMContentLoaded', function() {
  // Инициализация главного слайдера
  if (!$('.slider').hasClass('slick-initialized')) {
    $('.slider').slick({
      dots: true,
      speed: 500,
      infinite: true,
      slidesToScroll: 1,
      slidesToShow: 1,
    });
  }

  // Инициализация слайдера товаров
  if (!$('.products').hasClass('slick-initialized')) {
  $('.products').slick({
    dots: false,
    infinite: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 3000,
    slidesToShow: 4,
    slidesToScroll: 1, // ← ЛИСТАЕМ ПО ОДНОЙ!
    waitForAnimate: true, // ← КРИТИЧЕСКИ ВАЖНО
    adaptiveHeight: false,
    arrows: false,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  });
  }

  // Обработчики событий (отвязываем старые, чтобы не дублировать)
  $('.products').off('afterChange').on('afterChange', onSliderChange);
  $('.slider').off('afterChange').on('afterChange', onSliderChange);

  initCart();
});

