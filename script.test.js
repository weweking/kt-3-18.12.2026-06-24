const { test } = require('node:test');
const assert = require('node:assert/strict');

const { Book, EBook } = require('./script.js');

// Тесты класса Book

test('Book: сохраняет название и автора', () => {
    const book = new Book('Война и мир', 'Лев Толстой');

    assert.equal(book.title, 'Война и мир');
    assert.equal(book.author, 'Лев Толстой');
});

test('Book: getInfo возвращает название и автора', () => {
    const book = new Book('Преступление и наказание', 'Фёдор Достоевский');

    assert.equal(
        book.getInfo(),
        'Преступление и наказание — Фёдор Достоевский'
    );
});

test('Book: changeTitle меняет название и не затрагивает автора', () => {
    const book = new Book('Старое название', 'Автор');

    book.changeTitle('Новое название');

    assert.equal(book.title, 'Новое название');
    assert.equal(book.author, 'Автор');
    assert.equal(book.getInfo(), 'Новое название — Автор');
});

// Тесты класса EBook

test('EBook: наследуется от Book и сохраняет все свойства', () => {
    const ebook = new EBook('Мастер и Маргарита', 'Михаил Булгаков', 'pdf');

    assert.ok(ebook instanceof Book);
    assert.equal(ebook.title, 'Мастер и Маргарита');
    assert.equal(ebook.author, 'Михаил Булгаков');
    assert.equal(ebook.format, 'pdf');
});

test('EBook: getFileName возвращает название с форматом файла', () => {
    const ebook = new EBook('Мастер и Маргарита', 'Михаил Булгаков', 'pdf');

    assert.equal(ebook.getFileName(), 'Мастер и Маргарита.pdf');
});

test('EBook: getFileName не добавляет вторую точку перед форматом', () => {
    const ebook = new EBook('Книга', 'Автор', '.epub');

    assert.equal(ebook.getFileName(), 'Книга.epub');
});

test('EBook: наследует getInfo от Book', () => {
    const ebook = new EBook('1984', 'Джордж Оруэлл', 'fb2');

    assert.equal(ebook.getInfo(), '1984 — Джордж Оруэлл');
});

test('EBook: changeTitle обновляет название в getInfo и getFileName', () => {
    const ebook = new EBook('Старое название', 'Автор', 'pdf');

    ebook.changeTitle('Новое название');

    assert.equal(ebook.title, 'Новое название');
    assert.equal(ebook.getInfo(), 'Новое название — Автор');
    assert.equal(ebook.getFileName(), 'Новое название.pdf');
});

test('scripts.js реэкспортирует те же классы, что и script.js', () => {
    const compatibilityExports = require('./scripts.js');

    assert.equal(compatibilityExports.Book, Book);
    assert.equal(compatibilityExports.EBook, EBook);
});
