
const Joi = require('joi');
const bookCopyModel = require('../models/bookCopyModel');

// LAB 11 STARTS HERE - Step 4

// Import bookModel to check if the book exists before adding a copy
const bookModel = require('../models/bookModel');

// LAB 11 ENDS HERE


// LAB 9 - Joi validation schema
const copySchema = Joi.object({
    isbn: Joi.string().length(10).required(),
    copyNo: Joi.number().integer().min(1).required()
});


// LAB 11 STARTS HERE - Step 3

// Joi validation for adding a new book copy
// ISBN must have 10 characters
// Copy number must be a whole number between 1 and 255
// Rental rate must be at least $2.50

const addCopySchema = Joi.object({
    isbn: Joi.string().length(10).required(),
    copyNo: Joi.number().integer().min(1).max(255).required(),
    rentalRate: Joi.number().min(2.5).required()
});

// LAB 11 ENDS HERE


// LAB 7 - GET one book copy
async function getCopy(req, res) {
    try {
        const copy = await bookCopyModel.getCopy(
            req.params.isbn,
            req.params.copyNo
        );

        if (copy === null) {
            return res.status(404).json({ error: 'Not found' });
        }

        res.status(200).json(copy);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}

// LAB 7 - Update one copy's rental rate
async function updateCopy(req, res) {
    try {
        const copy = await bookCopyModel.updateCopy(
            req.params.isbn,
            req.params.copyNo,
            req.body.rentalRate
        );

        if (copy === null) {
            return res.status(404).json({ error: 'Not found' });
        }

        res.status(200).json(copy);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}

// LAB 7 - DELETE one book copy
async function deleteCopy(req, res) {
    try {
        const deleted = await bookCopyModel.deleteCopy(
            req.params.isbn,
            req.params.copyNo
        );

        if (deleted === false) {
            return res.status(404).json({ error: 'Not found' });
        }

        res.status(204).send();

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}

// LAB 8 and 9 - Rent a book copy
async function rentCopy(req, res) {
    const { error, value } = copySchema.validate(req.params);

    if (error) {
        return res.status(400).json({
            error: error.details[0].message
        });
    }

    const isbn = value.isbn;
    const copyNo = value.copyNo;

    try {
        const available = await bookCopyModel.checkAvailable(isbn, copyNo);

        if (available === null) {
            return res.status(404).json({ error: 'Not found' });
        }

        if (available === false) {
            return res.status(409).json({
                error: 'Copy is already rented'
            });
        }

        await bookCopyModel.markRented(isbn, copyNo);

        res.status(200).json({
            ISBN: isbn,
            copyNo: copyNo,
            Status: 'M'
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
}

// LAB 9 - Return a book copy
async function returnCopy(req, res) {
    const { error, value } = copySchema.validate(req.params);

    if (error) {
        return res.status(400).json({
            error: error.details[0].message
        });
    }

    try {
        const available = await bookCopyModel.checkAvailable(
            value.isbn,
            value.copyNo
        );

        if (available === null) {
            return res.status(404).json({ error: 'Not found' });
        }

        if (available === true) {
            return res.status(409).json({
                error: 'Copy is not rented'
            });
        }

        await bookCopyModel.markReturned(value.isbn, value.copyNo);

        res.status(200).json({
            ISBN: value.isbn,
            copyNo: value.copyNo,
            Status: 'D'
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
}


// LAB 11 STARTS HERE - Add a new book copy

async function createCopy(req, res) {

    // Fix-it:
    // 1. Predict: I expect the request to return 500.
    //
    // 2. Explain: The addCopy function will fail when it
    // tries to insert a copy with an ISBN that does not
    // exist in the Book table. This is because every
    // book copy must belong to an existing book.
    //
    // 3. Fix: Use getBookByIsbn to check if the book exists.
    // If the book is null, return 404 before checking
    // whether the copy already exists.


    // STEP 3 - Validate the request

    // Use an empty object if the user does not send a body
    // This prevents the server from crashing
    const body = req.body || {};

    // Get the ISBN from the URL and the other values
    // from the request body for Joi validation
    const { error, value } = addCopySchema.validate({
        isbn: req.params.isbn,
        copyNo: body.copyNo,
        rentalRate: body.rentalRate
    });

    // Return 400 if any of the values are invalid
    if (error) {
        return res.status(400).json({
            error: error.details[0].message
        });
    }

    try {

        // STEP 4 - Check if the book exists

        // Reuse the existing function from bookModel
        const book = await bookModel.getBookByIsbn(value.isbn);

        // Cannot add a copy if the original book does not exist
        if (book === null) {
            return res.status(404).json({
                error: 'Not found'
            });
        }


        // STEP 5 - Check if the copy already exists

        // Search for the same ISBN and copy number
        const existing = await bookCopyModel.getCopy(
            value.isbn,
            value.copyNo
        );

        // Return 409 to prevent adding a duplicate copy
        if (existing !== null) {
            return res.status(409).json({
                error: 'Copy already exists'
            });
        }


        // STEP 6 - Add the new book copy

        // If all the checks pass, insert the new copy
        // into the database using the model function
        const copy = await bookCopyModel.addCopy(
            value.isbn,
            value.copyNo,
            value.rentalRate
        );

        // Return 201 because a new copy has been created
        res.status(201).json(copy);

    } catch (err) {

        // Display the error in the terminal for troubleshooting
        console.error(err);

        // Return 500 if there is a database error
        res.status(500).json({
            error: 'Database error'
        });
    }
}

// LAB 11 ENDS HERE


// Export all Controller functions
module.exports = {
    getCopy,
    updateCopy,
    deleteCopy,
    rentCopy,
    returnCopy,

    // LAB 11 STARTS HERE
    createCopy
    // LAB 11 ENDS HERE
};
