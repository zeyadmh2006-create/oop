import { InsufficientFundsError } from "./errors/InsufficientFundsError";
import { InvalidAmountError } from "./errors/InvalidAmountError";
import { Bank } from "./models/Bank";
import { CurrentAccount } from "./models/CurrentAccount";
import { SavingsAccount } from "./models/SavingsAccount";

function handleError(err: unknown): void {
    if (err instanceof InsufficientFundsError) {
        console.log(`Insufficient Funds: needed ${err.needed.toLocaleString()}, available ${err.available.toLocaleString()}`);
    } else if (err instanceof InvalidAmountError) {
        console.log(`Invalid Amount: ${err.message}`);
    } else if (err instanceof Error) {
        console.log(`Bank Error: ${err.message}`);
    } else {
        console.log("Unknown error", err);
    }
}

const bank = new Bank();

const saraSavings = new SavingsAccount("Sara", 10000, "1111", 0.102);
const omarCurrent = new CurrentAccount("Omar", 2000, "2222", 5000);

bank.openAccount(saraSavings);
bank.openAccount(omarCurrent);

console.log(`Opened ${saraSavings.accountNumber} for ${saraSavings.owner} (Savings, ${saraSavings.getBalance().toLocaleString()} EGP)`);
console.log(`Opened ${omarCurrent.accountNumber} for ${omarCurrent.owner} (Current, ${omarCurrent.getBalance().toLocaleString()} EGP, overdraft ${omarCurrent.overdraftLimit.toLocaleString()})`);

try {
    const transferAmount = 1500;
    bank.transfer(saraSavings.accountNumber, omarCurrent.accountNumber, transferAmount, "1111");
    console.log(`Transfer ${transferAmount.toLocaleString()} EGP ${saraSavings.accountNumber} -> ${omarCurrent.accountNumber}: done`);

    const omarWithdraw = 6000;
    omarCurrent.withdraw(omarWithdraw, "2222");
    console.log(`${omarCurrent.owner} withdrew ${omarWithdraw.toLocaleString()} EGP balance ${omarCurrent.getBalance().toLocaleString()} EGP`);

    omarCurrent.withdraw(4000, "2222"); // هيفشل: المتاح 2,500 بس
} catch (err) {
    handleError(err);
}

try {
    const interest = saraSavings.addMonthlyInterest();
    console.log(`${saraSavings.owner} monthly interest added: ${Math.round(interest).toLocaleString()} EGP`);

    saraSavings.deposit(-100); // InvalidAmountError
} catch (err) {
    handleError(err);
}

console.log(`Total deposits in bank: ${bank.getTotalDeposits().toLocaleString()} EGP`);