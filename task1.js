class BankAccount {
  constructor(owner, initialBalance = 0) {
    this.owner = owner;
    this.balance = initialBalance >= 0 ? initialBalance : 0;
  }

  deposit(amount) {
    if (amount <= 0) {
      console.log("Помилка: сума поповнення має бути більшою за нуль.");
      return;
    }
    this.balance += amount;
    console.log(`Рахунок поповнено на ${amount} грн.`);
  }

  withdraw(amount) {
    if (amount <= 0) {
      console.log("Помилка: сума зняття має бути більшою за нуль.");
      return;
    }
    if (amount > this.balance) {
      console.log("Помилка: недостатньо коштів на рахунку.");
      return;
    }
    this.balance -= amount;
    console.log(`Знято ${amount} грн.`);
  }

  showBalance() {
    console.log(`Власник: ${this.owner} | Поточний баланс: ${this.balance} грн.`);
  }
}

// Перевірка роботи
const account = new BankAccount("Олена", 1000);
account.showBalance();
account.deposit(500);
account.deposit(-100); // Спроба поповнити від'ємною сумою
account.withdraw(300);
account.withdraw(2000); // Спроба зняти більше, ніж є
account.showBalance();
