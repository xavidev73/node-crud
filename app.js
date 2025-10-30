require('dotenv').config()
const express = require('express')

const app =  express()

app.get('/',(req,res)=>{
    res.send('Hola Xavier desde localhost')
})


const PORT = process.env.PORT ?? 3100

app.listen(PORT,()=> console.log(`http://localhost:${PORT}`))
