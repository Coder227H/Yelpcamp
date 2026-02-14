
const mongoose = require('mongoose');
const cities = require('./cities');
const { descriptors, places } = require('./seedHelpers');
const Campground = require('../models/campground');

mongoose.connect('mongodb://127.0.0.1:27017/yelp-camp-maptiler');
const db = mongoose.connection;
db.on('error', console.error.bind(console, 'connection error:'));
db.once('open', () => {
    console.log('Database connected');
});

const sample = array => array[Math.floor(Math.random() * array.length)];

const seedDB = async () => {
    await Campground.deleteMany({});
    for (let i = 0; i < 50; i++) {
        const random1000 = Math.floor(Math.random() * 1000);
        const price = Math.floor(Math.random() * 20) + 10;
        const camp = new Campground({
            author: '697f1578f09f81e76b1816fa', // Replace with a valid user ID from your database
            location: `${cities[random1000].city}, ${cities[random1000].state}`,
            geometry: {
                type: "Point",
                coordinates: [
                    cities[random1000].longitude,
                    cities[random1000].latitude,
                ]
            },
            title: `${sample(descriptors)} ${sample(places)}`,
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
            price, // shorthand for price: price
            images: [
                {
                    url: 'https://res.cloudinary.com/dvzegwmg6/image/upload/v1769417388/YelpCamp/vyn6m2emidmd9m07bqrf.jpg',
                    filename: 'YelpCamp/vyn6m2emidmd9m07bqrf',

                },
                {
                    url: 'https://res.cloudinary.com/dvzegwmg6/image/upload/v1769417388/YelpCamp/qc3u6m1h2kz1npuutqtr.jpg',
                    filename: 'YelpCamp/qc3u6m1h2kz1npuutqtr',

                }
            ]
        })
        await camp.save();
    }
}

seedDB().then(() => {
    mongoose.connection.close();
});