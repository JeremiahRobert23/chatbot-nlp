// Import the express module to create the server
const express = require('express')

// create instance of an express application
const app = express();

//define port for server to listen on, defaulting to 3000 if not specified in env vars
const PORT = process.env.PORT || 3000

//endpoint sending "Hello World "
app.get('/', (req,res)=> {
    res.send("Hello World!");

});


//additional endpt for chatbot api
app.get('/api/chat', (req, res)=> {
    res.json({message: 'Chatbot is ready '})
});

app.listen(PORT, ()=>{
    console.log(`Server is running and listening to the http://localhost:${PORT}`)
});



