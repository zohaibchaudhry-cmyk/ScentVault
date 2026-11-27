const mongoose = require('mongoose');

// Connect to MongoDB
mongoose.connect(process.env.DB_KEY)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err));