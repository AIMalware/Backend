const mongoose = require('mongoose')
async function connectDB()
{
    await mongoose.connect("mongodb+srv://Yashwanth:Yash12345@cluster0.j5x39rv.mongodb.net/health")
    console.log("Yashwanth DB is connected")
}
module.exports = connectDB