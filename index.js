// Select all card bodies (each product)
const cardBodies = document.querySelectorAll('.list-products .card-body');
const totalDisplay = document.querySelector('.total');

// Helper: recalculate and update total price
function updateTotal() {
  let total = 0;
  document.querySelectorAll('.list-products .card-body').forEach(card => {
    const quantity = parseInt(card.querySelector('.quantity').textContent, 10);
    const unitPriceText = card.querySelector('.unit-price').textContent;
    const unitPrice = parseInt(unitPriceText.replace(/[^0-9]/g, ''), 10);
    total += quantity * unitPrice;
  });
  totalDisplay.textContent = total + ' $';
}

// Attach events to a single card
function attachCardEvents(card) {
  const plusBtn = card.querySelector('.fa-plus-circle');
  const minusBtn = card.querySelector('.fa-minus-circle');
  const trashBtn = card.querySelector('.fa-trash-alt');
  const heartBtn = card.querySelector('.fa-heart');
  const quantityDisplay = card.querySelector('.quantity');

  // Plus: increase quantity
  plusBtn.addEventListener('click', () => {
    let qty = parseInt(quantityDisplay.textContent, 10);
    qty++;
    quantityDisplay.textContent = qty;
    updateTotal();
  });

  // Minus: decrease quantity (minimum 0)
  minusBtn.addEventListener('click', () => {
    let qty = parseInt(quantityDisplay.textContent, 10);
    if (qty > 0) {
      qty--;
      quantityDisplay.textContent = qty;
      updateTotal();
    }
  });

  // Trash: remove item from cart
  trashBtn.addEventListener('click', () => {
    card.remove();
    updateTotal();
  });

  // Heart: toggle like (color change)
  heartBtn.addEventListener('click', () => {
    heartBtn.classList.toggle('liked');
    if (heartBtn.classList.contains('liked')) {
      heartBtn.style.color = 'red';
    } else {
      heartBtn.style.color = 'black';
    }
  });
}

// Initialize all cards on page load
cardBodies.forEach(card => attachCardEvents(card));