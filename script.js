(() => {
  const WHATSAPP_NUMBER = '244929380982';
  const cart = [];

  const header = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const siteNav = document.getElementById('siteNav');
  const cartToggle = document.getElementById('cartToggle');
  const cartPanel = document.getElementById('cartPanel');
  const cartClose = document.getElementById('cartClose');
  const cartOverlay = document.getElementById('cartOverlay');
  const cartItems = document.getElementById('cartItems');
  const cartEmpty = document.getElementById('cartEmpty');
  const cartTotal = document.getElementById('cartTotal');
  const cartBadge = document.getElementById('cartBadge');
  const checkoutBtn = document.getElementById('checkoutBtn');
  const reserveForm = document.getElementById('reserveForm');
  const formFeedback = document.getElementById('formFeedback');
  const year = document.getElementById('year');

  const formatAOA = (value) => `${Number(value).toLocaleString('en-US')} AOA`;

  function updateHeader() {
    header.classList.toggle('scrolled', window.scrollY > 12);
  }

  function setMenu(open) {
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    siteNav.classList.toggle('open', open);
  }

  function setCart(open) {
    cartPanel.classList.toggle('open', open);
    cartPanel.setAttribute('aria-hidden', String(!open));
    cartToggle.setAttribute('aria-expanded', String(open));
    cartOverlay.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) cartClose.focus();
  }

  function renderCart() {
    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
      total += item.price;
      const row = document.createElement('div');
      row.className = 'cart-item';
      row.innerHTML = `
        <div>
          <span class="cart-item-name"></span>
          <span class="cart-item-price"></span>
        </div>
        <button class="cart-remove" type="button" aria-label="Remover item">
          <i class="fas fa-trash-alt" aria-hidden="true"></i>
        </button>
      `;
      row.querySelector('.cart-item-name').textContent = item.name;
      row.querySelector('.cart-item-price').textContent = formatAOA(item.price);
      row.querySelector('.cart-remove').addEventListener('click', () => {
        cart.splice(index, 1);
        renderCart();
      });
      cartItems.appendChild(row);
    });

    cartTotal.textContent = formatAOA(total);
    cartBadge.textContent = String(cart.length);
    cartEmpty.classList.toggle('visible', cart.length === 0);
    checkoutBtn.disabled = cart.length === 0;
  }

  function addToCart(name, price, button) {
    cart.push({ name, price: Number(price) });
    renderCart();

    if (button) {
      const original = button.textContent;
      button.textContent = 'Adicionado';
      button.classList.add('added');
      button.disabled = true;
      setTimeout(() => {
        button.textContent = original;
        button.classList.remove('added');
        button.disabled = false;
      }, 900);
    }
  }

  function checkout() {
    if (cart.length === 0) return;
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    let message = '🍽️ *PEDIDO SABOR DE CASA* 🍽️\n\n';
    cart.forEach((item) => {
      message += `- ${item.name}: ${formatAOA(item.price)}\n`;
    });
    message += `\n💰 *Total: ${formatAOA(total)}*`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  }

  function clearFeedback() {
    formFeedback.textContent = '';
    formFeedback.className = 'form-feedback';
    reserveForm.querySelectorAll('.invalid').forEach((el) => el.classList.remove('invalid'));
  }

  function handleReserve(event) {
    event.preventDefault();
    clearFeedback();

    const name = document.getElementById('name');
    const date = document.getElementById('date');
    const time = document.getElementById('time');
    const people = document.getElementById('people');
    const fields = [name, date, time, people];
    const missing = fields.filter((field) => !field.value.trim());

    if (missing.length > 0) {
      missing.forEach((field) => field.classList.add('invalid'));
      formFeedback.textContent = 'Por favor, preencha todos os campos para reservar.';
      formFeedback.classList.add('error');
      missing[0].focus();
      return;
    }

    const message = `📅 *RESERVA SABOR DE CASA* 📅\n\nNome: ${name.value.trim()}\nData: ${date.value}\nHora: ${time.value}\nPessoas: ${people.value}\n\nPor favor, confirme minha reserva. Obrigado!`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    formFeedback.textContent = 'Reserva pronta! A mensagem foi aberta no WhatsApp.';
    formFeedback.classList.add('success');
    reserveForm.reset();
    people.value = '2';
  }

  menuToggle.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
  cartToggle.addEventListener('click', () => setCart(!cartPanel.classList.contains('open')));
  cartClose.addEventListener('click', () => setCart(false));
  cartOverlay.addEventListener('click', () => setCart(false));
  checkoutBtn.addEventListener('click', checkout);
  reserveForm.addEventListener('submit', handleReserve);

  document.querySelectorAll('.add-to-cart').forEach((button) => {
    button.addEventListener('click', () => addToCart(button.dataset.name, button.dataset.price, button));
  });

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      setMenu(false);
      const top = target.getBoundingClientRect().top + window.scrollY - (header.offsetHeight + 12);
      window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
      history.pushState(null, '', href);
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      setMenu(false);
      setCart(false);
    }
  });

  document.addEventListener('click', (event) => {
    if (!siteNav.classList.contains('open')) return;
    const withinNav = siteNav.contains(event.target);
    const withinToggle = menuToggle.contains(event.target);
    if (!withinNav && !withinToggle) setMenu(false);
  });

  year.textContent = String(new Date().getFullYear());
  updateHeader();
  renderCart();
  window.addEventListener('scroll', updateHeader, { passive: true });
})();