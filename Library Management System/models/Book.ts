import { LibraryItem } from "./LibraryItem.js";
export class Book implements LibraryItem {
    private static nextId = 1;
    private static totalCreated = 0;
    public readonly id: number;
    private _isBorrowed = false;
    private _year!: number;

    constructor(
        public title: string,
        public author: string,
        year: number,
        public isbn?: string
    ) {
        this.id = Book.nextId++;
        this.year = year;
    }
    public get year(): number {
        return this._year;
    }
    public set year(value: number) {
        const currentYear = new Date().getFullYear();
        if (!Number.isInteger(value) || value < 1450 || value > currentYear) {
            throw new Error(`Invalid publication year: ${value}. Must be between 1450 and ${currentYear}.`);
        }
        this._year = value;
    }
    public get isAvailable(): boolean {
        return !this._isBorrowed;
    }
    public markBorrowed(): void {
        if (this._isBorrowed) {
            throw new Error(`"${this.title}" is already borrowed.`);
        }
        this._isBorrowed = true;
    }
    public markReturned(): void {
        if (!this._isBorrowed) {
            throw new Error(`"${this.title}" is not currently borrowed.`);
        }
        this._isBorrowed = false;
    }
    public describe(): string {
        const status = this.isAvailable ? "available" : "borrowed";
        return `#${this.id} ${this.title} by ${this.author} (${this._year}) ${status}`;
    }
    public static getTotalBooks(): number {
        return Book.totalCreated;
    }
}