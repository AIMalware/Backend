const express = require('express')
const yash = require('./models/note.model');
const app = express()
app.use(express.json())
app.get('/',(req,res)=>{
    res.send("Hamza Ali Mazari");
})

app.post('/velocity',async(req,res)=>{
    const data = req.body
    await yash.create(
        {
            title:data.title,
            description:data.description,

        }
    )
    res.status(201).json({
        message:"Note created successfully",
        data:data
    })
})
app.get('/velocity',async(req,res)=>{
    const data = await yash.find();

    res.status(200).json({
        message:"Data fetched succesfully",
        yourData:data
    })

})

module.exports = app