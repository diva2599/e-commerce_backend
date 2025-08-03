const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({

    "Email" : String,
    "Password" : String,
    "Mobile_Number" : Number,
    "First_Name" : String,
    "Last_Name" : String,
    "Gender" : String,
    user_file: {
    type: String,
    required: false 
  }

})


module.exports = mongoose.model("users", userSchema)