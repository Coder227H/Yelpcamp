const express = require('express');
const router = express.Router();
const User = require('../models/user');
const passport = require('passport');
const { storeReturnTo } = require('../middleware');
const user = require('../controller/user');

router.route('/register')
    .get( user.renderRegisterForm)
    .post( user.registerUser);

router.route('/login')
    .get( user.renderLoginForm)
    .post( storeReturnTo, passport.authenticate('local', { failureFlash: true, failureRedirect: '/login' }), user.loginUser);


router.get('/logout', user.logoutUser);

module.exports = router;