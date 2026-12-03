
const sql = require('mssql');
const dbConfig = require('../dbConfig');

// LAB 10 - GET all books and search by title
async function getAllBooks(title) {
    let connection;

    try {
        connection = await sql.connect(dbConfig);
        const request = connection.request();

        let query = 'SELECT ISBN, Title, YearPublish, PublisherID, BookCat FROM Book';

        if (title) {
            query += " WHERE Title LIKE '%' + @title + '%'";
            request.input('title', sql.VarChar(200), title);
        }

        const result = await request.query(query);

        return result.recordset;

    } finally {
        if (connection) await connection.close();
    }
}

// LAB 6 - GET one book by ISBN
async function getBookByIsbn(isbn) {
    let connection;

    try {
        connection = await sql.connect(dbConfig);
        const request = connection.request();

        request.input('isbn', sql.Char(10), isbn);

        const result = await request.query(
            'SELECT ISBN, Title, YearPublish, PublisherID, BookCat FROM Book WHERE ISBN = @isbn'
        );

        if (result.recordset.length === 0) {
            return null;
        }

        return result.recordset[0];

    } finally {
        if (connection) await connection.close();
    }
}

// LAB 6 - POST a new book and its author
async function createBook(isbn, title, yearPublish, publisherId, bookCat, authorId) {
    let connection;
    let transaction;

    try {
        connection = await sql.connect(dbConfig);
        transaction = new sql.Transaction(connection);

        await transaction.begin();

        // Insert into Book table
        const bookRequest = transaction.request();

        bookRequest.input('isbn', sql.Char(10), isbn);
        bookRequest.input('title', sql.VarChar(200), title);
        bookRequest.input('yearPublish', sql.Char(4), yearPublish);
        bookRequest.input('publisherId', sql.SmallInt, publisherId);
        bookRequest.input('bookCat', sql.Char(2), bookCat);

        const bookResult = await bookRequest.query(
            'INSERT INTO Book (ISBN, Title, YearPublish, PublisherID, BookCat) ' +
            'OUTPUT INSERTED.* VALUES (@isbn, @title, @yearPublish, @publisherId, @bookCat)'
        );

        // Insert into BookAuthor table
        const authorRequest = transaction.request();

        authorRequest.input('isbn', sql.Char(10), isbn);
        authorRequest.input('authorId', sql.SmallInt, authorId);

        await authorRequest.query(
            'INSERT INTO BookAuthor (ISBN, AuthorID) VALUES (@isbn, @authorId)'
        );

        // Commit both operations
        await transaction.commit();

        return bookResult.recordset[0];

    } catch (err) {

        // Roll back the transaction if an error occurs
        if (transaction) {
            try {
                await transaction.rollback();
            } catch (rollbackErr) {
                console.error(rollbackErr);
            }
        }

        // Rethrow the error to the Controller
        throw err;

    } finally {
        if (connection) await connection.close();
    }
}

// Export all Model functions
module.exports = {
    getAllBooks,
    getBookByIsbn,
    createBook
};
