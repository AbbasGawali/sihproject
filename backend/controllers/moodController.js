const MoodLog = require('../models/MoodLog');

exports.addMood = async (req, res) => {
  try {
    const {userId, mood, score, notes} = req.body;
    const log = await MoodLog.create({user:userId, mood, score, notes});
    res.json(log);
  } catch(err){ res.status(500).json({error:err.message}); }
};

exports.getMoodByUser = async (req, res) => {
  try {
    const {userId} = req.params;
    const logs = await MoodLog.find({user:userId}).sort({createdAt:-1});
    res.json(logs);
  } catch(err){ res.status(500).json({error:err.message}); }
};
