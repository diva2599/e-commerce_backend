const express = require("express")
const bcrypt = require('bcryptjs');
const multer = require("multer")
const cors = require("cors")
const path = require('path');
require ("./config")
const User = require("./user")
const app = express()
app.use(cors());
app.use (express.json())

const uplode= multer({
    storage:multer.diskStorage({
        destination:function(req,file,cb)
        {
            cb(null,"uplode")
        },
        filename:function(req,file,cb)
        {
            const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname)); 
        }
    })
}).single("user_file");


app.get( "/" , async (req, res) => {
    
    let data = await User.find()
    res.send(data)
    
})

app.get("/:id" , async (req, res) => {

    let id = req.params.id
    let data = await User.findById(id)
    res.send (data)
})

app.post("/submit",  uplode , async (req, res) => {
   const data = {
    ...req.body,
    user_file : req.file.filename
    
   } 
    const user = new User (data)
    let result = await user.save()
    res.send(data)

})

app.post("/login", async (req, res) => {

   let Email = req.body.Email
   let Password = req.body.Password
   const user = await User.findOne({Email});
   if (!user) {
      return res.status(400).json({ message: "User not found" });
    }
    //const isMatch = await bcrypt.compare(Password, user.Password);
    if (Password == user.Password)
    {
        res.send(user)
    }
    else {
        return res.status(400).json({ message: "Password not found" });
    }
})

app.put("/update/:id" ,uplode , async (req, res) => {

    const id = req.params.id;
     const data = {
    ...req.body,
    user_file : req.file.filename
    
   } 
    const updatedUser = await User.findByIdAndUpdate(id, data);

    res.send (updatedUser)

})

app.delete("/delete/:id" , async (req, res) => {
    
    const id = req.params.id;
    const result = await User.findByIdAndDelete(id);

    
    res.send(result)
})

app.listen (5000)
