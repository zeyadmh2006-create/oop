import { Book } from "./Book.js";
export class Member {
    private static nextMemberId = 1;
    public static readonly MAX_BOOKS = 3;
    public readonly memberId: number;
    private borrowed: Book[] = [];
    constructor(public name: string) {
        this.memberId = Member.nextMemberId++;
    }
    public get borrowedCount(): number {
        return this.borrowed.length;
    }
    public canBorrow(): boolean {
        return this.borrowed.length < Member.MAX_BOOKS;
    }
    public addBorrowedBook(book: Book): void {
        if (!this.canBorrow()) {
            throw new Error(`${this.name} cannot borrow more than ${Member.MAX_BOOKS} books`);
        }
        this.borrowed.push(book);
    }
    public removeBorrowedBook(bookId: number): Book {
        const index = this.borrowed.findIndex((b) => b.id === bookId);
        if (index === -1) {
            throw new Error(`${this.name} has not borrowed book #${bookId}.`);
        }
        const [removed] = this.borrowed.splice(index, 1);
        return removed;
    }
}