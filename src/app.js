require("dotenv").config()
const express = require("express");
const app = express();

app.use(express.json());
app.use(require("morgan")("dev"));

app.use("/api/v1/users", require("./routes/users.route"))

const PORT = process.env.PORT;
const MONGODB_URL = process.env.MONGODB_URL;

const mongoose = require("mongoose");

mongoose.connect(MONGODB_URL)
    .then(() => {
        console.log("Connected to MONGODB Successfully");
        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        })
    })
    .catch(err => {
        console.log('Error MONGODB', err.message);
    })
