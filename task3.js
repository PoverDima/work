class Wallet {
  #balance;
  #transactions;

  constructor(initialBalance = 0) {
    this.#balance = initialBalance >= 0 ? initialBalance : 0;
    this.#transactions = [];
    if (this.#balance > 0) {
      this.#transactions.push(`Початковий баланс: +${this.#balance} грн`);
    }
  }

  addMoney(amount) {
    if (amount <= 0) {
      console.log("Сума поповнення має бути більшою за 0.");
      return;
    }
    this.#balance += amount;
    this.#transactions.push(`Поповнення: +${amount} грн`);
    console.log(`Гаманець поповнено на ${amount} грн.`);
  }

  spendMoney(amount) {
    if (amount <= 0) {
      console.log("Сума витрати має бути більшою за 0.");
      return;
    }
    if (amount > this.#balance) {
      console.log("Недостатньо коштів у гаманці.");
      return;
    }
    this.#balance -= amount;
    this.#transactions.push(`Витрата: -${amount} грн`);
    console.log(`Витрачено ${amount} грн.`);
  }

  getBalance() {
    return this.#balance;
  }

  showTransactions() {
    console.log("Історія операцій:");
    this.#transactions.forEach((op) => console.log(`- ${op}`));
  }
}

// Перевірка роботи
const myWallet = new Wallet(500);
myWallet.addMoney(250);
myWallet.spendMoney(120);
console.log(`Поточний баланс: ${myWallet.getBalance()} грн`);
myWallet.showTransactions();

// Спроба змінити #balance напряму викличе помилку SyntaxError:
// myWallet.#balance = 10000;
