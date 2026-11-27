const mongoose = require('mongoose');

// Define the fragrance schema
const fragranceSchema = new mongoose.Schema({
    name: String,
    brand: String,
    concentration: String,
    size: Number,
    price: Number,
    season: String,
    rating: Number
});

module.exports = mongoose.model('Fragrance', fragranceSchema);
