const buttons = document.querySelectorAll('.select-btn');
const summaryText = document.getElementById('summary-text');
const form = document.getElementById('order-form');
const customerName = document.getElementById('customer-name');
const size = document.getElementById('size');
const addIns = document.getElementById('add-ins');

let selectedDrink = '';

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    selectedDrink = button.dataset.name;
    summaryText.textContent = `Selected drink: ${selectedDrink}`;
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!selectedDrink) {
    summaryText.textContent = 'Please choose a drink before placing your order.';
    return;
  }

  const message = `${customerName.value || 'Friend'} ordered a ${size.value.toLowerCase()} ${selectedDrink} with ${addIns.value.toLowerCase()}.`;
  summaryText.textContent = message;
});
