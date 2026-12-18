// Задание 1. Класс Book.
class Book {
    constructor(title, author) {
        this.title = title;
        this.author = author;
    }

    getInfo() {
        return `${this.title} — ${this.author}`;
    }

    changeTitle(newTitle) {
        this.title = newTitle;
    }
}

// Задание 2. Класс EBook, наследующий Book.
class EBook extends Book {
    constructor(title, author, format) {
        super(title, author);
        this.format = format;
    }

    getFileName() {
        const extension = String(this.format).replace(/^\./, '');
        return `${this.title}.${extension}`;
    }
}

module.exports = { Book, EBook };
