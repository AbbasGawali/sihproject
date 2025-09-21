const mongoose = require('mongoose');

const JournalSchema = new mongoose.Schema({
  user: {type: mongoose.Schema.Types.ObjectId, ref:'User'},
  title: {type:String},
  body: {type:String},
  createdAt: {type:Date, default:Date.now}
});

module.exports = mongoose.model('Journal', JournalSchema);
