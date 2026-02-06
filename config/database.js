const mongoose = require('mongoose');
require('dotenv').config();

const connectWithDb = () => {
    mongoose.connect(process.env.DATABASE_URL)
    .then(() => {
        console.log("Database connected successfully");
    })
    .catch((err) => {
        console.log("Facing Error while connecting to database");
        console.log(err);
        process.exit(1);
    })
};
module.exports = connectWithDb;