//Mongoose require
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
//Schema
const adminSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, 'Username is required'],
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: 6,
        select: false
    }
}, {
    timestamps: true
});
//Hooks
adminSchema.pre("save", async function(next){
    if (!this.isModified("password"))  return next(); 
    this.password = await bcrypt.hash(this.password, 10);
    next();
})

adminSchema.methods.comparePassword = async function(matchedPassword){
    return await bcrypt.compare(matchedPassword, this.password);
}
//Model
const Admin = mongoose.model('Admin', adminSchema);
//Export
module.exports = Admin;
