import { BankAccount } from "./BankAccount";

export class Bank {
    private accounts: Map<string, BankAccount> = new Map();

    public openAccount(account: BankAccount): void {
        this.accounts.set(account.accountNumber, account);
    }

    public getAccount(accountNumber: string): BankAccount {
        const account = this.accounts.get(accountNumber);
        if (!account) {
            throw new Error(`Account ${accountNumber} not found.`);
        }
        return account;
    }

    public transfer(fromNo: string, toNo: string, amount: number, pin: string): void {
        if (fromNo === toNo) {
            throw new Error("Cannot transfer to the same account.");
        }
        const fromAccount = this.getAccount(fromNo);
        const toAccount = this.getAccount(toNo);

        fromAccount.withdraw(amount, pin);
        try {
            toAccount.deposit(amount);
        } catch (error) {
            fromAccount.deposit(amount); // rollback: رجّع الفلوس للمرسل
            throw error;
        }
    }

    public getTotalDeposits(): number {
        let total = 0;
        for (const account of this.accounts.values()) {
            total += account.getBalance();
        }
        return total;
    }
}