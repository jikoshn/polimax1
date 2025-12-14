const products = [
  {
    id: 1,
    name: "Омега-3 Преміум",
    description: "Рибячий жир найвищої якості для здоров'я серця та судин",
    price: 450,
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400"
  },
  {
    id: 2,
    name: "Вітамін D3 + K2",
    description: "Підтримка імунітету та міцність кісток",
    price: 320,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400"
  },
  {
    id: 3,
    name: "Мультівітамінний комплекс",
    description: "Повний набір вітамінів та мінералів для щоденного прийому",
    price: 380,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400"
  },
  {
    id: 4,
    name: "Магній + B6",
    description: "Для нервової системи та зняття стресу",
    price: 290,
    image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400"
  },
  {
    id: 5,
    name: "Колаген Морський",
    description: "Для краси шкіри, волосся та нігтів",
    price: 520,
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=400"
  },
  {
    id: 6,
    name: "Цинк + Селен",
    description: "Підтримка імунної системи та антиоксидантний захист",
    price: 260,
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=400"
  },
  {
    id: 7,
    name: "Пробіотики",
    description: "Для здоров'я травної системи та мікрофлори кишечника",
    price: 410,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400"
  },
  {
    id: 8,
    name: "Спіруліна Органік",
    description: "Натуральний суперфуд, багатий на білок та мінерали",
    price: 480,
    image: "https://images.unsplash.com/photo-1579722820308-d74e571900a9?w=400"
  }
];

let cart = [];

function displayProducts() {
  const grid = document.getElementById('productsGrid');
  let productHTML = '';

  products.forEach(product => {
    productHTML += `
      <div class="product-card">
        <img src="${product.image}" alt="${product.name}" class="product-image">
        <div class="product-info">
          <h3 class="product-name">${product.name}</h3>
          <p class="product-description">${product.description}</p>
          <div class="product-footer">
            <span class="product-price">${product.price} грн</span>
            <button class="btn-add-cart" onclick="addToCart(${product.id})">Купити</button>
          </div>
        </div>
      </div>
    `;
  });

  grid.innerHTML = productHTML;
}

window.addToCart = function(productId) {
  const product = products.find(p => p.id === productId);

  if (product) {
    cart.push(product);
    updateCartCount();
    showNotification(`${product.name} додано до кошика! 🛒`);
  }
}

function updateCartCount() {
  const cartCount = document.getElementById('cartCount');
  cartCount.textContent = cart.length;
  cartCount.style.display = cart.length > 0 ? 'flex' : 'none';
}

function showNotification(message) {
  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => notification.classList.add('show'), 100);

  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => notification.remove(), 300);
  }, 2000);
}

window.openCartDialog = function() {
  const dialog = document.getElementById('cartDialog');
  updateCartDisplay();
  dialog.showModal();
}

window.closeCartDialog = function() {
  const dialog = document.getElementById('cartDialog');
  dialog.close();
}

function updateCartDisplay() {
  const cartContent = document.getElementById('cartContent');
  const cartTotal = document.getElementById('cartTotal');

  if (cart.length === 0) {
    cartContent.innerHTML = '<p class="empty-cart">Корзина порожня</p>';
    cartTotal.textContent = '0 грн';
    return;
  }

  let html = '';
  cart.forEach((item, index) => {
    html += `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-image">
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">${item.price} грн</div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${index})">Видалити</button>
      </div>
    `;
  });

  cartContent.innerHTML = html;
  cartTotal.textContent = `${calculateTotalPrice()} грн`;
}

window.removeFromCart = function(index) {
  cart.splice(index, 1);
  updateCartCount();
  updateCartDisplay();
}

window.checkout = function() {
  if (cart.length === 0) {
    alert('Корзина порожня!');
    return;
  }

  alert(`Дякуємо за замовлення! Загальна сума: ${calculateTotalPrice()} грн \nМи зв'яжемося з вами найближчим часом!`);
  cart = [];
  updateCartCount();
  closeCartDialog();
}

window.scrollToProducts = function() {
  const productsSection = document.getElementById('products');
  productsSection.scrollIntoView({ behavior: 'smooth' });
}

document.addEventListener('DOMContentLoaded', function() {
  displayProducts();

  const contactForm = document.getElementById('contactForm');

  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const inputs = this.querySelectorAll('input, textarea');
    let isValid = true;

    inputs.forEach(input => {
      if (!input.value.trim()) {
        isValid = false;
      }
    });

    if (isValid) {
      alert('Дякуємо за ваше звернення! Ми зв\'яжемося з вами найближчим часом.');
      this.reset();
    } else {
      alert('Будь ласка, заповніть всі поля форми!');
    }
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  });

  document.querySelectorAll('.feature-card, .product-card, .review-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.6s ease';
    observer.observe(card);
  });
});

function showProductInfo(productId) {
  const product = products.find(p => p.id === productId);
  console.log(`Продукт: ${product.name}, Ціна: ${product.price} грн`);
}

function calculateTotalPrice() {
  let tottal = 0;

  cart.forEach(item => {
    tottal += item.price;
  });

  return tottal;
}
