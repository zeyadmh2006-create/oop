export class InsufficientFundsError extends Error {
    constructor(public readonly needed: number, public readonly available: number) {
        super(`Insufficient funds: needed ${needed}, available ${available}`);
        this.name = "InsufficientFundsError";
        Object.setPrototypeOf(this, InsufficientFundsError.prototype);
    }
}