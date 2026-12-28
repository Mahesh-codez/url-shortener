const express = require("express");
const app = express();

const { connectToMongoDb } = require('./connection')
const urlRoute = require("./routes/url")
const PORT = 8000;


connectToMongoDb('mongodb://localhost:27017/my-short-url')
.then(() => console.log("Mongodb Connected"));

app.use(express.json());



app.use('/url', urlRoute);
app.listen(PORT, () => console.log(`Server started at port: ${PORT}`));
