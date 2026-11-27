var express = require('express');
var router = express.Router();
var Fragrance = require('../models/fragrance');

// Display all fragrances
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
// Display the add fragrance form
router.get('/add', function(req, res) {
    res.render('add', { title: 'Add Fragrance' });
});

// Save a new fragrance to MongoDB
router.post('/add', async function(req, res, next) {
    try {
        await Fragrance.create(req.body);
        res.redirect('/fragrances');
    } catch (err) {
        next(err);
    }
});
// Display the edit fragrance form
router.get('/edit/:id', async function(req, res, next) {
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

// Update the fragrance in MongoDB
router.post('/edit/:id', async function(req, res, next) {
    try {
        await Fragrance.findByIdAndUpdate(req.params.id, req.body);
        res.redirect('/fragrances');
    } catch (err) {
        next(err);
    }
});
// Delete a fragrance from MongoDB
router.post('/delete/:id', async function(req, res, next) {
    try {
        await Fragrance.findByIdAndDelete(req.params.id);
        res.redirect('/fragrances');
    } catch (err) {
        next(err);
    }
});
module.exports = router;