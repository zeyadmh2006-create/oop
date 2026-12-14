import { InsufficientFundsError } from "../errors/InsufficientFundsError";
import { InvalidAmountError } from "../errors/InvalidAmountError";

export class BankAccount {
    private static nextAccountNumber = 1001;

    public readonly accountNumber: string;
    public readonly owner: string;
    protected balance: number;
    #pin: string;
    private transactions: string[] = [];

    constructor(owner: string, initialBalance: number, pin: string) {
        if (initialBalance < 0) {
            throw new InvalidAmountError("Initial balance cannot be negative.");
        }
        this.accountNumber = `EG-${BankAccount.nextAccountNumber++}`;
        this.owner = owner;
        this.balance = initialBalance;
        this.#pin = pin;
        this.log(`Account opened with balance ${initialBalance.toLocaleString()} EGP`);
    }

    public get history(): readonly string[] {
        return [...this.transactions];
    }

    public getBalance(): number {
        return this.balance;
    }

    public verifyPin(pin: string): boolean {
        return this.#pin === pin;
    }

    protected log(message: string): void {
        this.transactions.push(message);
    }

    public deposit(amount: number): void {
        if (amount <= 0) {
            throw new InvalidAmountError(`Deposit amount must be greater than 0. Received: ${amount}`);
        }
        this.balance += amount;
        this.log(`Deposited ${amount.toLocaleString()} EGP (balance: ${this.balance.toLocaleString()} EGP)`);
    }

    public withdraw(amount: number, pin: string): void {
        if (amount <= 0) {
            throw new InvalidAmountError(`Withdrawal amount must be greater than 0. Received: ${amount}`);
        }
        if (!this.verifyPin(pin)) {
            throw new Error("Invalid PIN.");
        }
        if (amount > this.balance) {
            throw new InsufficientFundsError(amount, this.balance);
        }
        this.balance -= amount;
        this.log(`Withdrew ${amount.toLocaleString()} EGP (balance: ${this.balance.toLocaleString()} EGP)`);
    }
}