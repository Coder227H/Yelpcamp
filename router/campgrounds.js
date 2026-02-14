const express = require('express');
const router = express.Router();
const Campground = require('../models/campground');
const { isLoggedIn, validateCampground, isAuthor } = require('../middleware');
const campgrounds = require('../controller/campground');
const multer  = require('multer')
const { storage } = require('../cloudinary'); // node automatically looks for index.js
const upload = multer({ storage });

router.route('/')
    .get(campgrounds.index)
    .post(isLoggedIn, validateCampground, upload.array('image'), campgrounds.createCampground);
    

router.get('/new', isLoggedIn, campgrounds.newRenderForm);

router.route('/:id')
    .get( campgrounds.showCampground)
    .put( isLoggedIn, isAuthor, validateCampground, upload.array('image'), campgrounds.updateCampground)
    .delete( isLoggedIn, isAuthor, campgrounds.deleteCampground);

router.get('/:id/edit', isLoggedIn, isAuthor, campgrounds.editRenderForm);





module.exports = router;