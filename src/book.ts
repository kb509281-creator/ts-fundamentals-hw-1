import type { BookId, Genre, LoanStatus } from "./types";

interface BookDetails {
  id: BookId;
  title: string;
  author: string;
  year: number;
  genre: Genre;
}

export class Book {
  readonly id: BookId;
  readonly title: string;
  readonly author: string;
  readonly year: number;
  readonly genre: Genre;
  private status: LoanStatus = "available";
  private borrowedBy: string | null = null;

  constructor(opts: BookDetails) {
    this.id = opts.id;
    this.title = opts.title;
    this.author = opts.author;
    this.year = opts.year;
    this.genre = opts.genre;
  }

  getStatus(): LoanStatus {
    return this.status;
  }

  markBorrowed(personName: string): void {
    if (this.status === "borrowed") {
      throw new Error(`Already borrowed by ${this.borrowedBy}`);
    }
    this.borrowedBy = personName;
    this.status = "borrowed";
  }

  markReturned(): void {
    if (this.status === "available") throw new Error("Already available");
    this.borrowedBy = null;
    this.status = "available";
  }

  getInfo(): string {
    const label = this.status === "available" ? "Available" : `Borrowed by ${this.borrowedBy}`;
    return `${this.title} — ${this.author} (${this.year}), ${this.genre} [${label}]`;
  }
}

