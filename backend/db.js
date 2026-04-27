const mongoose = require('mongoose');

const mongoURI = 'mongodb+srv://Gofood:mern123@cluster0.uj2dbx7.mongodb.net/gofoodmern?retryWrites=true&w=majority';

const mongoDB = async () => {
    try {
        await mongoose.connect(mongoURI);
        console.log("MongoDB connected");

        const fetched_data = mongoose.connection.db.collection("food_items");
        const data = await fetched_data.find({}).toArray();

        const foodCategory = mongoose.connection.db.collection("foodCategory");
        const catData = await foodCategory.find({}).toArray();

        global.foodData = data;        
        global.foodCategory = catData;

    } catch (error) {
        console.error("MongoDB connection error:", error);
    }
};

module.exports = mongoDB;