
const authorModel = require('../models/authorModel');

// TEST 1 - GET all authors
async function getAllAuthors(req, res) {
    try {
        const authors = await authorModel.getAllAuthors();

        res.status(200).json(authors);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}

// TEST 2, 3 and 7 - GET author by ID
async function getAuthorById(req, res) {
    const authorId = Number(req.params.id);

    if (!Number.isInteger(authorId)) {
        return res.status(400).json({
            error: 'Invalid author id'
        });
    }

    try {
        const author = await authorModel.getAuthorById(authorId);

        if (author === null) {
            return res.status(404).json({
                error: 'Not found'
            });
        }

        res.status(200).json(author);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}

// TEST 4 - POST create author
async function createAuthor(req, res) {
    const { id, name } = req.body || {};

    if (!Number.isInteger(id) ||
        typeof name !== 'string' ||
        name.trim() === '') {
        return res.status(400).json({
            error: 'Invalid author data'
        });
    }

    try {
        const author = await authorModel.createAuthor(id, name);

        res.status(201).json(author);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}

// TEST 5 - PUT update author
async function updateAuthor(req, res) {
    const authorId = Number(req.params.id);
    const { name } = req.body || {};

    if (!Number.isInteger(authorId)) {
        return res.status(400).json({
            error: 'Invalid author id'
        });
    }

    if (typeof name !== 'string' || name.trim() === '') {
        return res.status(400).json({
            error: 'Invalid author name'
        });
    }

    try {
        const author = await authorModel.updateAuthor(
            authorId,
            name
        );

        if (author === null) {
            return res.status(404).json({
                error: 'Not found'
            });
        }

        res.status(200).json(author);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}

// TEST 6 - DELETE author
async function deleteAuthor(req, res) {
    const authorId = Number(req.params.id);

    if (!Number.isInteger(authorId)) {
        return res.status(400).json({
            error: 'Invalid author id'
        });
    }

    try {
        const deleted = await authorModel.deleteAuthor(authorId);

        if (deleted === false) {
            return res.status(404).json({
                error: 'Not found'
            });
        }

        res.status(204).send();

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}

// Export all Author Controller functions
module.exports = {
    getAllAuthors,
    getAuthorById,
    createAuthor,
    updateAuthor,
    deleteAuthor
};
