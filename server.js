const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const nodemailer = require("nodemailer")

const app = express()

app.use(express.json())
app.use(cors())

mongoose.connect("mongodb://127.0.0.1:27017/portfolio")

const MessageSchema = new mongoose.Schema({
name:String,
email:String,
message:String
})

const Message = mongoose.model("Message",MessageSchema)
app.post("/contact", async (req,res)=>{
  const message = new Message(req.body)
  await message.save()
  res.send("saved")
})

app.post("/contact", async(req,res)=>{

const message = new Message(req.body)

await message.save()

res.send("Message Saved")

})
app.get("/messages", async(req,res)=>{

const messages = await Message.find()

res.json(messages)

})

app.listen(5000,"0.0.0.0",()=>{
console.log("Server running")
})
// delete message

app.delete("/delete/:id", async (req,res)=>{

await Message.findByIdAndDelete(req.params.id)

res.send("Deleted")

})
const transporter = nodemailer.createTransport({
service: "gmail",
auth: {
user: "adityakale6918@gmail.com",
pass: "Pass@6918"
}
})