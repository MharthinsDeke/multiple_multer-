const express = require ('express');
require ('./config/database');
const productRouter = require('./routes/productRouter')
const PORT = process.env.PORT || 2025

const app = express();

app.use(express.json());
app.use(productRouter)

app.listen(PORT,()=>{
    console.log(`Server is listening to port: ${PORT}`)
})