// Model
const Admin = require("../models/Admin.model");
// Joi 
const AdminSchema = require("./Validation/Admin.validation");
//JWT
const jwt = require("jsonwebtoken");
const signToken = (id) => {
    return jwt.sign({id},process.env.JWT_SECRET,{expiresIn: "7d"}) 
}