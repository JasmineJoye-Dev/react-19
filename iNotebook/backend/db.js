const mongoose = require('mongoose');
const mongooUrl = "mongodb://localhost:27017/iNotebook";

const ConnectToMongo = () => {
    mongoose.connect()
};

module.exports = ConnectToMongo;