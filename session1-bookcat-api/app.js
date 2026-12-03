require('dotenv').config();

const express = require('express');

// SESSION 6 - CHECKPOINT 1
const bookCopyController = require('./controllers/bookCopyController');

// SESSION 6 - CHECKPOINT 2
const bookController = require('./controllers/bookController');

// SESSION 6 - CHECKPOINT 3
const authorController = require('./controllers/authorController');

const generalController = require('./controllers/generalController');

const app = express();

app.use(express.json());

// GENERAL ROUTES START HERE

app.get('/', generalController.getHome);
app.get('/categories', generalController.getCategories);
app.get('/about', generalController.getAbout);

// GENERAL ROUTES END HERE


// SESSION 6 - CHECKPOINT 3 STARTS HERE

app.get('/authors', authorController.getAllAuthors);
app.get('/authors/:id', authorController.getAuthorById);
app.post('/authors', authorController.createAuthor);
app.put('/authors/:id', authorController.updateAuthor);
app.delete('/authors/:id', authorController.deleteAuthor);

// SESSION 6 - CHECKPOINT 3 ENDS HERE


// SESSION 6 - CHECKPOINT 2 STARTS HERE

app.get('/books', bookController.getAllBooks);
app.get('/books/:isbn', bookController.getBookByIsbn);
app.post('/books', bookController.createBook);

// SESSION 6 - CHECKPOINT 2 ENDS HERE


// SESSION 6 - CHECKPOINT 1 STARTS HERE

app.get('/books/:isbn/copies/:copyNo', bookCopyController.getCopy);

app.put('/books/:isbn/copies/:copyNo', bookCopyController.updateCopy);

app.delete('/books/:isbn/copies/:copyNo', bookCopyController.deleteCopy);

app.put('/books/:isbn/copies/:copyNo/rent', bookCopyController.rentCopy);

app.put('/books/:isbn/copies/:copyNo/return', bookCopyController.returnCopy);

// SESSION 6 - CHECKPOINT 1 ENDS HERE


// LAB 11 NEW CODE STARTS HERE

// Add a new copy to an existing book
app.post('/books/:isbn/copies', bookCopyController.createCopy); //new route for lab 11

// LAB 11 NEW CODE ENDS HERE

// Code	Explanation:

// app.post	Creates a new resource
// :isbn	Identifies the existing book
// /copies	Represents the book's copies
// bookCopyController	Identifies the controller file
// createCopy	Handles the request


// Start server
app.listen(3000, () => {
    console.log('Listening on port 3000');
});