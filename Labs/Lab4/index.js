const express = require('express');
const {json} = require("express");

const SERVER_PORT = process.env.PORT || 3000;
// create an express app
const app = express();

app.use('static', express.static('public'));

// http://localhost:3000/
app.get('/', (req, res) => {
    res.set('Content-Type', 'text/html');
    res.status(200).send('Hello World!');
})

// http://localhost:3000/index
app.get('/index', (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
})

// http://localhost:3000/contact
app.get('/contact', (req, res) => {
    res.sendFile(__dirname + "/public/contact.html");
})

// http://localhost:3000/about
app.get('/about', (req, res) => {
    res.set('Content-Type', 'text/html');
    res.status(200);
    res.send('<h1>About Page</h1><p>This is the about page</p>');
})

// http://localhost:3000/student
app.get('/student', (req, res) => {
    const stud = {
        method: "GET",
        name: 'John',
        age: 25,
        major: 'Computer Science'
    }
    // res.send(stud);
    res.type('application/json');
    //res.contentType(json());
    res.json(stud);
})

// http://localhost:3000/student
app.post('/student', (req, res) => {
    const stud = {
        method: "POST",
        name: 'John',
        age: 25,
        major: 'Computer Science'
    }
    // res.send(stud);
    res.type('application/json');
    //res.contentType(json());
    res.json(stud);
})

// http://localhost:3000/student
app.put('/student', (req, res) => {
    const stud = {
        method: "PUT",
        name: 'John',
        age: 25,
        major: 'Computer Science'
    }
    // res.send(stud);
    res.type('application/json');
    //res.contentType(json());
    res.json(stud);
})

// http://localhost:3000/student
app.delete('/student', (req, res) => {
    const stud = {
        method: "DELETE",
        name: 'John',
        age: 25,
        major: 'Computer Science'
    }
    // res.send(stud);
    res.type('application/json');
    //res.contentType(json());
    res.json(stud);
})

// Query Parameters
// http://localhost:3000/employee?name=John&age=25

// Path or Route Parameters
// http://localhost:3000/employee/Pritesh/30

// Body Parameters
// http://localhost:3000/employee



// app.listen(SERVER_PORT, () => {
//     console.log(`Server is running on port http://localhost${SERVER_PORT}/`);
// })

const server = app.listen(SERVER_PORT, () => {
    console.log(`Server is running on port http://localhost:${SERVER_PORT}/`);
    console.log(server.address())
})