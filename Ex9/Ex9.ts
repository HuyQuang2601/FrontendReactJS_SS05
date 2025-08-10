class Book {
    private id: number;
    private title: string;
    private author: string;
    private year: number;

    constructor(id: number, title: string, author: string, year: number) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }

    public getInfo(): string {
        return `[ID: ${this.id}] "${this.title}" - ${this.author} (${this.year})`;
    }

    public getId(): number {
        return this.id;
    }

    public getTitle(): string {
        return this.title;
    }

    public updateInfo(title: string, author: string, year: number): void {
        this.title = title;
        this.author = author;
        this.year = year;
    }
}

class Library {
    private books: Book[] = [];

    public addBook(book: Book): void {
        this.books.push(book);
    }

    public showBooks(): void {
        if (this.books.length === 0) {
            console.log("📚 Thư viện hiện chưa có sách.");
            return;
        }
        console.log("📚 Danh sách sách trong thư viện:");
        this.books.forEach((book, index) => {
            console.log(`${index + 1}. ${book.getInfo()}`);
        });
    }

    public findBooksByTitle(title: string): void {
        const searchTitle = title.toLowerCase();
        const foundBooks = this.books.filter(book =>
            book.getTitle().toLowerCase().includes(searchTitle)
        );

        if (foundBooks.length > 0) {
            console.log(`🔍 Kết quả tìm kiếm cho "${title}":`);
            foundBooks.forEach((book, index) => {
                console.log(`${index + 1}. ${book.getInfo()}`);
            });
        } else {
            console.log(`❌ Không tìm thấy sách nào với từ khóa "${title}".`);
        }
    }

    public deleteBookById(id: number): void {
        const index = this.books.findIndex(book => book.getId() === id);
        if (index !== -1) {
            this.books.splice(index, 1);
            console.log(`✅ Đã xóa sách có ID ${id}.`);
        } else {
            console.log(`❌ Không tìm thấy sách với ID ${id}.`);
        }
    }

    public updateBookById(id: number, newTitle: string, newAuthor: string, newYear: number): void {
        const book = this.books.find(b => b.getId() === id);
        if (book) {
            book.updateInfo(newTitle, newAuthor, newYear);
            console.log(`✅ Đã cập nhật thông tin sách có ID ${id}.`);
        } else {
            console.log(`❌ Không tìm thấy sách với ID ${id}.`);
        }
    }
}

const book1 = new Book(1,"Lược sử thời gian", "Stephen Hawking",2018);
const book2 = new Book(2,"Tôi tài giỏi bạn cũng thế", "Adam Khoo",2019);
const book3 = new Book(3,"Nihongo no mina", "Yamada Taro",2020);
const book4 = new Book(4,"Harry Potter", "J.K. Rowling",2001);
const book5 = new Book(5,"Không gia đình", "Hector Malot",1878);

const myLibrary = new Library();
myLibrary.addBook(book1);
myLibrary.addBook(book2);
myLibrary.addBook(book3);
myLibrary.addBook(book4);
myLibrary.addBook(book5);

myLibrary.showBooks();

myLibrary.updateBookById(3, "Python nâng cao", "Nguyễn Văn F", 2024);

myLibrary.deleteBookById(2);

console.log("\n📚 Danh sách sau cập nhật:");
myLibrary.showBooks();