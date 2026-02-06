const express = require('express');
 const app = express();

 require('dotenv').config();
 const PORT = process.env.PORT || 3000;

 // middleware
 app.use(express.json());

 const blog = require("./Routes/blog");

 // mount 
 app.use("/api/v1",blog);
 
 // Home route
 app.get("/", (req,res) => {
      res.send(`<h1>This is my HomePage Baby</h1>`);
 });
 
 // connection with database
 const connectWithDb = require('./config/database');
 connectWithDb();

 // start the server
 app.listen(PORT, () => {
   console.log(`Server is running at PORT no ${PORT}`)
 });