const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  email: {type:String, required:true, unique:true},
  password: {type:String, required:true},
  name: {type:String},
  avatarColor: {type:String, default:'#'+Math.floor(Math.random()*16777215).toString(16)},
  createdAt: {type:Date, default:Date.now},
  anonymous: {type:Boolean, default:true}
});

module.exports = mongoose.model('User', UserSchema);
