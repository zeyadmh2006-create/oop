import { InsufficientFundsError } from "../errors/InsufficientFundsError";
import { InvalidAmountError } from "../errors/InvalidAmountError";
import { BankAccount } from "./BankAccount";

export class CurrentAccount extends BankAccount {
    public readonly overdraftLimit: number;

    constructor(owner: string, initialBalance: number, pin: string, overdraftLimit: number) {
        super(owner, initialBalance, pin);
        this.overdraftLimit = overdraftLimit;
    }

    public override withdraw(amount: number, pin: string): void {
        if (amount <= 0) {
            throw new InvalidAmountError(`Withdrawal amount must be greater than 0. Received: ${amount}`);
        }
        if (!this.verifyPin(pin)) {
            throw new Error("Invalid PIN.");
        }
        const maxAvailable = this.balance + this.overdraftLimit;
        if (amount > maxAvailable) {
            throw new InsufficientFundsError(amount, maxAvailable);
        }
        this.balance -= amount;
        this.log(`Withdrew ${amount.toLocaleString()} EGP (balance: ${this.balance.toLocaleString()} EGP)`);
    }
}