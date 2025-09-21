const mongoose = require('mongoose');

const MoodLogSchema = new mongoose.Schema({
  user: {type: mongoose.Schema.Types.ObjectId, ref:'User'},
  mood: {type:String}, // e.g. 'happy','sad'
  score: {type:Number}, // 1-5
  notes: {type:String},
  createdAt: {type:Date, default:Date.now}
});

module.exports = mongoose.model('MoodLog', MoodLogSchema);
