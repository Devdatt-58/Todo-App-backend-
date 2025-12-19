const mongoose = require('mongoose');
require('dotenv').config();

const connectWithDb = async () => {
    try {
        await mongoose.connect(process.env.DATABASE_URL);
        console.log("Database connected successfully");
    } catch (error) {
        console.log("Issue in database connection");
        console.error(error.message);
        process.exit(1);
    }
};

module.exports = connectWithDb;



