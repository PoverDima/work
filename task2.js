class ShoppingCart {
  constructor() {
    this.products = [];
  }

  addProduct(name, price) {
    this.products.push({ name, price });
    console.log(`Товар "${name}" (${price} грн) додано до кошика.`);
  }

  removeProduct(name) {
    const index = this.products.findIndex((item) => item.name === name);
    if (index !== -1) {
      this.products.splice(index, 1);
      console.log(`Товар "${name}" видалено з кошика.`);
    } else {
      console.log(`Товар "${name}" не знайдено в кошику.`);
    }
  }

  getTotal() {
    return this.products.reduce((total, item) => total + item.price, 0);
  }

  showProducts() {
    if (this.products.length === 0) {
      console.log("Кошик порожній.");
      return;
    }
    console.log("Товари у кошику:");
    this.products.forEach((item, index) => {
      console.log(`${index + 1}. ${item.name} — ${item.price} грн`);
    });
    console.log(`Загальна вартість: ${this.getTotal()} грн`);
  }
}

// Перевірка роботи
const cart = new ShoppingCart();
cart.addProduct("Ноутбук", 25000);
cart.addProduct("Мишка", 800);
cart.addProduct("Клавіатура", 1500);
cart.showProducts();

cart.removeProduct("Мишка");
cart.showProducts();
