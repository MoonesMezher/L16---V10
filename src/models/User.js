const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username: String,
    age: Number,
    active: Boolean
});

const model = mongoose.model("User", userSchema)

module.exports = model