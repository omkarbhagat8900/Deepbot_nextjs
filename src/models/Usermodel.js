import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    _id : {type : String, required : true},
    name : {type : String, required : true},
    email : {type : String, required : true},
    image : {type : String, required : false},
}, {timestamps : true}) ; 

// if any user is already present with the same email then it will not create a new user but will return the existing user
const User = mongoose.models.User ||  mongoose.model("User" , UserSchema) ;

export default User ;