const mongoose = require('mongoose');

async function connectDB() {
    const uri = 'mongodb://localhost:27017/persons';
    await mongoose.connect(uri, {
        autoIndex: true,
    });
    console.log('Forbundet til MongoDB');
}
module.exports = {connectDB};