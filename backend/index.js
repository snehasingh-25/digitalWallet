const express = require('express');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
require("dotenv").config();
const JWT_SECRET = process.env.JWT_SECRET;
const bcrypt = require('bcrypt');

const cors=require('cors');


const {UserModel}= require('./db')

const app = express();
app.use(cors());
app.use(express.json());

const mainRouter=require('./routes/index')
app.use("/api/v1",mainRouter);

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));


app.listen(3000)