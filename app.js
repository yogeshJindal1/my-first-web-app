//This is my Dance website backend server
const express = require('express');
const app = express();
const path = require('path');
const bodyparser = require('body-parser');
const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/contactDance');
const port = 8000;

// Defining mongoose schema
const contactSchema = new mongoose.Schema({
  name: String,
  phone: String,
  email: String,
  address: String,
  concern: String
});
const Contact = mongoose.model('Contact', contactSchema);

//EXPRESS SPECIFIC CONTENT
app.use('/static', express.static('static')); // for serving static files
app.use(express.urlencoded())

// PUG SPECIFIC CONTENT

app.set('view engine', 'pug'); // set the template engine as pug
app.set('views',path.join(__dirname, 'views')); // set the views directiory

//ENDPOINTS

app.get("/", (req, res) =>{
    const params = {}
    res.status(200).render('home.pug',params);
});
app.get("/contact", (req, res) =>{
    const params = {}
    res.status(200).render('contact.pug',params);
});
app.post("/contact", (req, res) =>{
    var myData = new Contact(req.body);
    myData.save().then(()=> {
        res.send("This Item has been saved to the databse")
    }).catch(()=> {
        res.status(400).send("Item was not saved to the database")
    });
    // res.status(200).render('contact.pug');
});


//START THE SERVER
app.listen(port, () => {
    console.log(`The application started succesfully on port ${port}`);
});