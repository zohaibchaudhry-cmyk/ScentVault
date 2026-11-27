var express = require('express');
var router = express.Router();
var Fragrance = require('../models/fragrance');

// Check if the user is authenticated
function requireAuth(req, res, next) {
    if (req.isAuthenticated()) {
        return next();
    }
    res.redirect('/login');
}

// Read - available to everyone
router.get('/', async function(req, res, next) {
    try {
        const fragrances = await Fragrance.find();
        res.render('fragrances', {
            title: 'Fragrance Collection',
            fragrances: fragrances
        });
    } catch (err) {
        next(err);
    }
});

// Display add fragrance form
router.get('/add', requireAuth, function(req, res) {
    res.render('add', { title: 'Add Fragrance' });
});

// Create a fragrance
router.post('/add', requireAuth, async function(req, res, next) {
    try {
        await Fragrance.create(req.body);
        res.redirect('/fragrances');
    } catch (err) {
        next(err);
    }
});

// Display edit fragrance form
router.get('/edit/:id', requireAuth, async function(req, res, next) {
    try {
        const fragrance = await Fragrance.findById(req.params.id);
        res.render('edit', {
            title: 'Edit Fragrance',
            fragrance: fragrance
        });
    } catch (err) {
        next(err);
    }
});

// Update a fragrance
router.post('/edit/:id', requireAuth, async function(req, res, next) {
    try {
        await Fragrance.findByIdAndUpdate(req.params.id, req.body);
        res.redirect('/fragrances');
    } catch (err) {
        next(err);
    }
});

// Delete a fragrance
router.post('/delete/:id', requireAuth, async function(req, res, next) {
    try {
        await Fragrance.findByIdAndDelete(req.params.id);
        res.redirect('/fragrances');
    } catch (err) {
        next(err);
    }
});

module.exports = router;