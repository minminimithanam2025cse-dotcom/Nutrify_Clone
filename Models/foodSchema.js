const mongoose = require('mongoose')


let foodSchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, "Please Enter Food Name"],
        minlength: [2, "Food Name must contain at least 2 characters"]
    },

    category: {
        type: String,
        required: [true, "Please Enter Food Category"],
        enum: ["Fruits", "Vegetables", "Dairy", "Grains", "Meat", "Nuts", "Beverages"]
    },

    image: {
        type: String,
        required: [true, "Please Enter Food Image URL"]
    },

    servingSize: {
        type: Number,
        required: [true, "Please Enter Serving Size"],
        default:"100",
        min: [1, "Serving Size must be greater than 0"]
    },

    servingUnit: {
        type: String,
        required: [true, "Please Enter Serving Unit"],
        default:"g",
        enum: ["g", "ml", "piece", "cup"]
    },

    calories: {
        type: Number,
        required: [true, "Please Enter Calories"],
        min: [0, "Calories cannot be negative"]
    },

    protein: {
        type: Number,
        required: [true, "Please Enter Protein"],
        min: [0, "Protein cannot be negative"]
    },

    carbs: {
        type: Number,
        required: [true, "Please Enter Carbs"],
        min: [0, "Carbs cannot be negative"]
    },

    fats: {
        type: Number,
        required: [true, "Please Enter Fats"],
        min: [0, "Fats cannot be negative"]
    },

    fiber: {
        type: Number,
        required: [true, "Please Enter Fiber"],
        min: [0, "Fiber cannot be negative"]
    },

    sugar: {
        type: Number,
        required: [true, "Please Enter Sugar"],
        min: [0, "Sugar cannot be negative"]
    },

    saturatedFat: {
        type: Number,
        required: [true, "Please Enter Saturated Fat"],
        min: [0, "Saturated Fat cannot be negative"]
    },

    cholesterol: {
        type: Number,
        required: [true, "Please Enter Cholesterol"],
        min: [0, "Cholesterol cannot be negative"]
    },

    sodium: {
        type: Number,
        required: [true, "Please Enter Sodium"],
        min: [0, "Sodium cannot be negative"]
    },

    potassium: {
        type: Number,
        required: [true, "Please Enter Potassium"],
        min: [0, "Potassium cannot be negative"]
    },

    vitaminC: {
        type: Number,
        required: [true, "Please Enter Vitamin C"],
        min: [0, "Vitamin C cannot be negative"]
    },

    calcium: {
        type: Number,
        required: [true, "Please Enter Calcium"],
        min: [0, "Calcium cannot be negative"]
    },

    iron: {
        type: Number,
        required: [true, "Please Enter Iron"],
        min: [0, "Iron cannot be negative"]
    },

    foodType: {
        type: String,
        required: [true, "Please Enter Food Type"],
        enum: ["Vegetarian", "Non-Vegetarian", "Vegan"]
    }


})


let foodModel = mongoose.model("foods",foodSchema);

module.exports = foodModel;