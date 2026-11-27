const express = require('express');
const router = express.Router();
const passport = require('../config/passport');

// Google login
router.get('/google',
    passport.authenticate('google', { scope: ['profile', 'email'] })
);

// Google callback
router.get('/google/callback',
    passport.authenticate('google', {
        failureRedirect: '/login',
        successRedirect: '/fragrances'
    })
);

// GitHub login
router.get('/github',
    passport.authenticate('github')
);

// GitHub callback
router.get('/github/callback',
    passport.authenticate('github', {
        failureRedirect: '/login',
        successRedirect: '/fragrances'
    })
);

// Logout
router.post('/logout', function(req, res, next) {
    req.logout(function(err) {
        if (err) return next(err);
        res.redirect('/');
    });
});

module.exports = router;