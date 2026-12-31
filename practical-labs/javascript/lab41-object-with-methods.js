
// Lab 41: Object with Methods

const bankAccount = {
    accountHolder: "Rahul",
    accountNumber: "1234567890",
    balance: 5000,

    deposit(amount) {
        this.balance += amount;
        console.log("Deposited:", amount);
    },

    withdraw(amount) {
        if (amount <= this.balance) {
            this.balance -= amount;
            console.log("Withdrawn:", amount);
        } else {
            console.log("Insufficient balance.");
        }
    },

    displayBalance() {
        console.log("Current Balance:", this.balance);
    }
};

bankAccount.displayBalance();
bankAccount.deposit(2000);
bankAccount.withdraw(1000);
bankAccount.displayBalance();
