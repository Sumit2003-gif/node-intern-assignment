const express = require('express');
const dotenv = require('dotenv')
const {  connectDB } = require('./config/db');
const eventRoutes = require('./routes/eventRoutes')
const path = require('path')
const app = express();
const PORT = process.env.Port;

dotenv.config()

// Middleware for handle the JSON Data 
app.use(express.json())

app.use('/uploads', express.static(path.join(__dirname, 'uploads')))
app.use('/api/v3/app',eventRoutes)


app.get('/',(req,res)=>{
    res.send('Server is running...!')
})

// Server Start when the connected with the DataBase

connectDB().then(()=>{
    app.listen(PORT,()=>{
    console.log(`Server is Running omn port  ${PORT}`)
})
})

