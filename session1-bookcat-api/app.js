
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


// ========================================
// GENERAL ROUTES START HERE
// ========================================

// Original home route
app.get('/', generalController.getHome);

// Original categories route
app.get('/categories', generalController.getCategories);

// Original about route
app.get('/about', generalController.getAbout);

// ========================================
// GENERAL ROUTES END HERE
// ========================================


// ========================================
// SESSION 6 - CHECKPOINT 3 STARTS HERE
// ========================================

// TEST 1 - GET all authors
app.get('/authors', authorController.getAllAuthors);

// TEST 2, 3 and 7 - GET author by ID
app.get('/authors/:id', authorController.getAuthorById);

// TEST 4 - POST create author
app.post('/authors', authorController.createAuthor);

// TEST 5 - PUT update author
app.put('/authors/:id', authorController.updateAuthor);

// TEST 6 - DELETE author
app.delete('/authors/:id', authorController.deleteAuthor);

// ========================================
// SESSION 6 - CHECKPOINT 3 ENDS HERE
// ========================================


// ========================================
// SESSION 6 - CHECKPOINT 2 STARTS HERE
// ========================================

// LAB 10 - GET all books and search by title
app.get('/books', bookController.getAllBooks);

// LAB 6 - GET one book by ISBN
app.get('/books/:isbn', bookController.getBookByIsbn);

// LAB 6 - POST a new book and its author
app.post('/books', bookController.createBook);

// ========================================
// SESSION 6 - CHECKPOINT 2 ENDS HERE
// ========================================


// ========================================
// SESSION 6 - CHECKPOINT 1 STARTS HERE
// ========================================

// GET one copy of a book
app.get('/books/:isbn/copies/:copyNo', bookCopyController.getCopy);

// PUT: Change one copy's rental rate
app.put('/books/:isbn/copies/:copyNo', bookCopyController.updateCopy);

// DELETE one copy of a book
app.delete('/books/:isbn/copies/:copyNo', bookCopyController.deleteCopy);

// PUT: Rent a book copy
app.put('/books/:isbn/copies/:copyNo/rent', bookCopyController.rentCopy);

// PUT: Return a book copy
app.put('/books/:isbn/copies/:copyNo/return', bookCopyController.returnCopy);

// ========================================
// SESSION 6 - CHECKPOINT 1 ENDS HERE
// ========================================


// Start server
app.listen(3000, () => {
    console.log('Listening on port 3000');
});
