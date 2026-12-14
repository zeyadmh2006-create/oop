export class InvalidAmountError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "InvalidAmountError";
        Object.setPrototypeOf(this, InvalidAmountError.prototype);
    }
}