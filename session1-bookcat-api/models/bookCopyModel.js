
const sql = require('mssql');
const dbConfig = require('../dbConfig');

// LAB 7 - GET one book copy
async function getCopy(isbn, copyNo) {
    let connection;

    try {
        connection = await sql.connect(dbConfig);
        const request = connection.request();

        request.input('isbn', sql.Char(10), isbn);
        request.input('copyNo', sql.TinyInt, copyNo);

        const result = await request.query(
            'SELECT ISBN, CopyNo, RentalRate, Status FROM BookCopy ' +
            'WHERE ISBN = @isbn AND CopyNo = @copyNo'
        );

        if (result.recordset.length === 0) {
            return null;
        }

        return result.recordset[0];

    } finally {
        if (connection) await connection.close();
    }
}

// LAB 7 - Update one copy's rental rate
async function updateCopy(isbn, copyNo, rentalRate) {
    let connection;

    try {
        connection = await sql.connect(dbConfig);
        const request = connection.request();

        request.input('isbn', sql.Char(10), isbn);
        request.input('copyNo', sql.TinyInt, copyNo);
        request.input('rentalRate', sql.SmallMoney, rentalRate);

        const result = await request.query(
            'UPDATE BookCopy SET RentalRate = @rentalRate OUTPUT INSERTED.* ' +
            'WHERE ISBN = @isbn AND CopyNo = @copyNo'
        );

        if (result.rowsAffected[0] === 0) {
            return null;
        }

        return result.recordset[0];

    } finally {
        if (connection) await connection.close();
    }
}

// LAB 7 - DELETE one book copy
async function deleteCopy(isbn, copyNo) {
    let connection;

    try {
        connection = await sql.connect(dbConfig);
        const request = connection.request();

        request.input('isbn', sql.Char(10), isbn);
        request.input('copyNo', sql.TinyInt, copyNo);

        const result = await request.query(
            'DELETE FROM BookCopy WHERE ISBN = @isbn AND CopyNo = @copyNo'
        );

        return result.rowsAffected[0] > 0;

    } finally {
        if (connection) await connection.close();
    }
}

// LAB 8 - Check whether a book copy is available
async function checkAvailable(isbn, copyNo) {
    let connection;

    try {
        connection = await sql.connect(dbConfig);

        const result = await connection.request()
            .input('isbn', sql.Char(10), isbn)
            .input('copyNo', sql.TinyInt, copyNo)
            .query('SELECT Status FROM BookCopy WHERE ISBN = @isbn AND CopyNo = @copyNo');

        if (result.recordset.length === 0) return null;

        return result.recordset[0].Status === 'D';

    } finally {
        if (connection) await connection.close();
    }
}

// LAB 8 - Mark a book copy as rented
async function markRented(isbn, copyNo) {
    let connection;

    try {
        connection = await sql.connect(dbConfig);

        await connection.request()
            .input('isbn', sql.Char(10), isbn)
            .input('copyNo', sql.TinyInt, copyNo)
            .query("UPDATE BookCopy SET Status = 'M' WHERE ISBN = @isbn AND CopyNo = @copyNo");

    } finally {
        if (connection) await connection.close();
    }
}

// LAB 9 - Mark a book copy as returned
async function markReturned(isbn, copyNo) {
    let connection;

    try {
        connection = await sql.connect(dbConfig);

        await connection.request()
            .input('isbn', sql.Char(10), isbn)
            .input('copyNo', sql.TinyInt, copyNo)
            .query("UPDATE BookCopy SET Status = 'D' WHERE ISBN = @isbn AND CopyNo = @copyNo");

    } finally {
        if (connection) await connection.close();
    }
}


// LAB 11 STARTS HERE - Step 6

// Add a new copy to an existing book
async function addCopy(isbn, copyNo, rentalRate) {
    let connection;

    try {

        // Connect to the NPBookstore database
        connection = await sql.connect(dbConfig);
        const request = connection.request();

        // Pass the validated values from the controller
        // using the correct SQL data types
        request.input('isbn', sql.Char(10), isbn);
        request.input('copyNo', sql.TinyInt, copyNo);
        request.input('rentalRate', sql.SmallMoney, rentalRate);

        // Insert the new copy into the BookCopy table
        // Set the status to D so the new copy is available
        // Use today's date without the time to avoid
        // the DateIn constraint error

        const result = await request.query(
            "INSERT INTO BookCopy (ISBN, CopyNo, RentalRate, Status, DateIn) " +
            "OUTPUT INSERTED.* " +
            "VALUES (@isbn, @copyNo, @rentalRate, 'D', CAST(GETDATE() AS date))"
        );

        // Return the newly inserted book copy to the controller
        return result.recordset[0];

    } finally {

        // Close the database connection even if an error occurs
        if (connection) await connection.close();
    }
}

// LAB 11 ENDS HERE


// Export all Model functions
module.exports = {
    getCopy,
    updateCopy,
    deleteCopy,
    checkAvailable,
    markRented,
    markReturned,

    // LAB 11 STARTS HERE
    addCopy
    // LAB 11 ENDS HERE
};
