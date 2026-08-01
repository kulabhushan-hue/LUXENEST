(function () {
  const STORAGE_KEY = 'luxenest-cart';
  const cartShell = document.createElement('div');
  cartShell.className = 'cart-shell';
  cartShell.innerHTML = `
    <div class="cart-backdrop"></div>
    <div class="cart-panel" role="dialog" aria-label="Shopping cart">
      <div class="cart-header">
        <h3>Your Cart</h3>
        <button class="cart-close" type="button" aria-label="Close cart">✕</button>
      </div>
      <div class="cart-body">
        <div class="cart-empty">Your cart is empty.</div>
        <div class="cart-items" hidden></div>
      </div>
      <div class="cart-footer">
        <div class="cart-summary">
          <span>Total</span>
          <strong class="cart-total">$0.00</strong>
        </div>
        <div class="cart-actions">
          <button class="continue-btn" type="button">Continue Shopping</button>
          <button class="checkout-btn" type="button">Checkout</button>
        </div>
      </div>
    </div>
  `;

  const checkoutModal = document.createElement('div');
  checkoutModal.className = 'checkout-modal';
  checkoutModal.innerHTML = `
    <div class="checkout-backdrop"></div>
    <div class="checkout-panel">
      <h3>Complete your order</h3>
      <form class="checkout-form">
        <input type="text" name="name" placeholder="Your name" required>
        <input type="email" name="email" placeholder="Email" required>
        <input type="text" name="address" placeholder="Delivery address" required>
        <select name="payment" required>
          <option value="">Select payment</option>
          <option value="Card">Card</option>
          <option value="Cash on Delivery">Cash on Delivery</option>
          <option value="Bank Transfer">Bank Transfer</option>
        </select>
        <div class="checkout-actions">
          <button type="button" class="continue-btn cancel-checkout">Cancel</button>
          <button type="submit" class="checkout-btn">Place order</button>
        </div>
      </form>
      <div class="checkout-message"></div>
    </div>
  `;

  const toast = document.createElement('div');
  toast.className = 'cart-toast';
  document.body.appendChild(cartShell);
  document.body.appendChild(checkoutModal);
  document.body.appendChild(toast);

  const emptyState = cartShell.querySelector('.cart-empty');
  const itemsContainer = cartShell.querySelector('.cart-items');
  const totalEl = cartShell.querySelector('.cart-total');
  const badge = document.getElementById('cartBadge');
  const cartButton = document.querySelector('.cart-icon');
  const closeButton = cartShell.querySelector('.cart-close');
  const continueBtn = cartShell.querySelector('.continue-btn');
  const checkoutBtn = cartShell.querySelector('.checkout-btn');
  const checkoutForm = checkoutModal.querySelector('.checkout-form');
  const checkoutMessage = checkoutModal.querySelector('.checkout-message');
  const cancelCheckout = checkoutModal.querySelector('.cancel-checkout');

  let cart = loadCart();

  function loadCart() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch (e) {
      return [];
    }
  }

  function saveCart() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    render();
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(showToast.timeout);
    showToast.timeout = setTimeout(() => toast.classList.remove('show'), 1800);
  }

  function getCartCount() {
    return cart.reduce((sum, item) => sum + item.qty, 0);
  }

  function render() {
    if (badge) badge.textContent = getCartCount();
    if (!cart.length) {
      emptyState.hidden = false;
      itemsContainer.hidden = true;
      totalEl.textContent = '$0.00';
      return;
    }

    emptyState.hidden = true;
    itemsContainer.hidden = false;
    itemsContainer.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.title}">
        <div class="cart-item-content">
          <div class="cart-item-title">${item.title}</div>
          <div class="cart-item-meta">${item.variant}</div>
          <div class="cart-item-bottom">
            <div class="qty-controls">
              <button type="button" data-action="decrease" data-id="${item.id}">−</button>
              <span>${item.qty}</span>
              <button type="button" data-action="increase" data-id="${item.id}">+</button>
            </div>
            <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
          </div>
        </div>
        <button class="remove-item" type="button" data-action="remove" data-id="${item.id}">Remove</button>
      </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    totalEl.textContent = `$${total.toFixed(2)}`;
  }

  function openCart() {
    cartShell.classList.add('open');
    document.body.style.overflow = 'hidden';
    render();
  }

  function closeCart() {
    cartShell.classList.remove('open');
    document.body.style.overflow = '';
  }

  function addToCart(product) {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }
    saveCart();
    showToast(`${product.title} added to cart`);
  }

  function updateQty(id, delta) {
    cart = cart.map(item => item.id === id ? { ...item, qty: Math.max(0, item.qty + delta) } : item).filter(item => item.qty > 0);
    saveCart();
  }

  function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
  }

  if (cartButton) {
    cartButton.addEventListener('click', openCart);
  }

  if (closeButton) {
    closeButton.addEventListener('click', closeCart);
  }

  cartShell.querySelector('.cart-backdrop').addEventListener('click', closeCart);
  continueBtn.addEventListener('click', closeCart);
  checkoutBtn.addEventListener('click', () => {
    checkoutModal.classList.add('open');
    checkoutMessage.classList.remove('show');
    checkoutMessage.textContent = '';
  });

  cancelCheckout.addEventListener('click', () => checkoutModal.classList.remove('open'));
  checkoutModal.querySelector('.checkout-backdrop').addEventListener('click', () => checkoutModal.classList.remove('open'));

  checkoutForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const formData = new FormData(checkoutForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const address = formData.get('address');
    const payment = formData.get('payment');

    if (!name || !email || !address || !payment) {
      checkoutMessage.textContent = 'Please complete all fields.';
      checkoutMessage.classList.add('show');
      return;
    }

    checkoutMessage.textContent = `Thanks ${name}! Your order is confirmed and will be sent to ${address}.`;
    checkoutMessage.classList.add('show');
    cart = [];
    saveCart();
    checkoutForm.reset();
    setTimeout(() => checkoutModal.classList.remove('open'), 1400);
  });

  itemsContainer.addEventListener('click', function (event) {
    const button = event.target.closest('button');
    if (!button) return;
    const { action, id } = button.dataset;
    if (action === 'increase') updateQty(id, 1);
    if (action === 'decrease') updateQty(id, -1);
    if (action === 'remove') removeItem(id);
  });

  document.addEventListener('click', (event) => {
    const button = event.target.closest('.buy-now-btn');
    if (button) {
      const product = {
        id: button.dataset.id,
        title: button.dataset.title,
        price: Number(button.dataset.price || 0),
        variant: button.dataset.variant || 'Standard',
        image: button.dataset.image || 'image.png'
      };
      cart = [{ ...product, qty: 1 }];
      saveCart();
      showToast(`${product.title} ready for checkout`);
      openCart();
      checkoutBtn.click();
    }
  });

  document.querySelectorAll('.product-card').forEach((card) => {
    const addButton = card.querySelector('.add-to-cart-btn');
    if (addButton) {
      addButton.addEventListener('click', function () {
        const product = {
          id: addButton.dataset.id,
          title: addButton.dataset.title,
          price: Number(addButton.dataset.price || 0),
          variant: addButton.dataset.variant || 'Standard',
          image: addButton.dataset.image || 'image.png'
        };
        addToCart(product);
      });
    }
  });

  render();
})();
