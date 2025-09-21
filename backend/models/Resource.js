const mongoose = require('mongoose');

const ResourceSchema = new mongoose.Schema({
  title: {type:String},
  description: {type:String},
  url: {type:String},
  language: {type:String, default:'en'},
  tags: [String],
  createdAt: {type:Date, default:Date.now}
});

module.exports = mongoose.model('Resource', ResourceSchema);
