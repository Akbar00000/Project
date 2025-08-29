const moongoose = require('mongoose');

async function connectDB() {
    try {
        await moongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true
        }).then(() => console.log("Connected to MongoDb"))
    }catch (error) {
        console.log(error.message);
    }
}

module.exports = connectDB;
