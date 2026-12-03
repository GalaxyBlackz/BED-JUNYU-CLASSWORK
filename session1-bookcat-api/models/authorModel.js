
const sql = require('mssql');
const dbConfig = require('../dbConfig');

// TEST 1 - GET all authors
async function getAllAuthors() {
    let connection;

    try {
        connection = await sql.connect(dbConfig);

        const result = await connection.request()
            .query('SELECT AuthorID, Name FROM Author ORDER BY AuthorID');

        return result.recordset;

    } finally {
        if (connection) await connection.close();
    }
}

// TEST 2, 3 and 7 - GET author by ID
async function getAuthorById(authorId) {
    let connection;

    try {
        connection = await sql.connect(dbConfig);
        const request = connection.request();

        request.input('id', sql.Int, authorId);

        const result = await request.query(
            'SELECT AuthorID, Name FROM Author WHERE AuthorID = @id'
        );

        if (result.recordset.length === 0) {
            return null;
        }

        return result.recordset[0];

    } finally {
        if (connection) await connection.close();
    }
}

// TEST 4 - POST create author
async function createAuthor(id, name) {
    let connection;

    try {
        connection = await sql.connect(dbConfig);
        const request = connection.request();

        request.input('id', sql.Int, id);
        request.input('name', sql.NVarChar, name);

        const result = await request.query(
            'INSERT INTO Author (AuthorID, Name) OUTPUT INSERTED.* VALUES (@id, @name)'
        );

        return result.recordset[0];

    } finally {
        if (connection) await connection.close();
    }
}

// TEST 5 - PUT update author
async function updateAuthor(authorId, name) {
    let connection;

    try {
        connection = await sql.connect(dbConfig);
        const request = connection.request();

        request.input('id', sql.Int, authorId);
        request.input('name', sql.NVarChar, name);

        const result = await request.query(
            'UPDATE Author SET Name = @name OUTPUT INSERTED.* WHERE AuthorID = @id'
        );

        if (result.rowsAffected[0] === 0) {
            return null;
        }

        return result.recordset[0];

    } finally {
        if (connection) await connection.close();
    }
}

// TEST 6 - DELETE author
async function deleteAuthor(authorId) {
    let connection;

    try {
        connection = await sql.connect(dbConfig);
        const request = connection.request();

        request.input('id', sql.Int, authorId);

        const result = await request.query(
            'DELETE FROM Author WHERE AuthorID = @id'
        );

        return result.rowsAffected[0] > 0;

    } finally {
        if (connection) await connection.close();
    }
}

// Export all Author Model functions
module.exports = {
    getAllAuthors,
    getAuthorById,
    createAuthor,
    updateAuthor,
    deleteAuthor
};
