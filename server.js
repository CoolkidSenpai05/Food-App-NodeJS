const express = require('express');
const colors = require('colors');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');

//config env
dotenv.config();

//rest object
const app = express();

//middleware
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

//route
//URL: http://localhost:8080
app.get('/', (req, res) => {
    return res.status(200).send("<h1>Welcome to Food Server APP </h1>");
});

//Port
const PORT = process.env.PORT || 8080;

//listen
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`.bgRed.white);
});