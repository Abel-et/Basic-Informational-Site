// create an express
const express = require('express')

// built in node.js module to handle file path
const path = require('path')

// initial the node js
const app = express()

const PORT = 3001;

// Home page Route 
app.get('/',(req, res)=>{
    res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

app.get('/about',(req,res)=>{
    res.sendFile(path.join(__dirname, 'public','about.html'))
})

app.get('/contact',(req,res)=>{
    res.sendFile(path.join(__dirname, 'public', 'contact-me.html'))
})

app.use((req,res)=>{
    res.status(404).sendFile(path.join(__dirname,'public', '404.html'))
})

app.listen(PORT,()=>{
    console.log(`Server is running at http://localhost:${PORT}`)
})
