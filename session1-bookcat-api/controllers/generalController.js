
// Original home route
function getHome(req, res) {
    res.send('Welcome to the Book Category API');
}

// Original categories route
function getCategories(req, res) {
    res.json([
        { id: 1, name: 'Fiction' },
        { id: 2, name: 'Non-Fiction' },
        { id: 3, name: 'Biography' }
    ]);
}

// Original about route
function getAbout(req, res) {
    res.send('Hello! I am a student at Ngee Ann Polytechnic. I am learning Backend Development using Node.js and Express.');
}

// Export all General Controller functions
module.exports = {
    getHome,
    getCategories,
    getAbout
};
