import fs from "fs";
import path from "path";

export type Book = {
  bookNo: number;
  bookName: string;
};

type DbShape = { books: Book[] };

const dbPath = path.join(process.cwd(), "data", "books.json");

// TODO 1: Implement readDb(): DbShape
function readDb(): DbShape {
  // If file doesn't exist, create folder + file
  if (!fs.existsSync(dbPath)) {
    const dir = path.dirname(dbPath);

    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    const initialData: DbShape = { books: [] };
    fs.writeFileSync(dbPath, JSON.stringify(initialData, null, 2), "utf-8");
    return initialData;
  }

  const fileText = fs.readFileSync(dbPath, "utf-8");
  return JSON.parse(fileText);
}

// TODO 2: Implement writeDb(db: DbShape)
function writeDb(db: DbShape) {
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), "utf-8");
}

export function readBooks(): Book[] {
  // TODO 3
  return readDb().books;
}

export function addBook(bookName: string): Book {
  // TODO 4
  const db = readDb();

  const maxBookNo =
    db.books.length > 0
      ? Math.max(...db.books.map((b) => b.bookNo))
      : 0;

  const newBook: Book = {
    bookNo: maxBookNo + 1,
    bookName,
  };

  db.books.push(newBook);
  writeDb(db);

  return newBook;
}
