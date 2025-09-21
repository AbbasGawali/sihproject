const Journal = require('../models/Journal');

exports.createEntry = async (req, res) => {
  try {
    const {userId, title, body} = req.body;
    const j = await Journal.create({user:userId, title, body});
    res.json(j);
  } catch(err){ res.status(500).json({error:err.message}); }
};

exports.getEntries = async (req, res) => {
  try {
    const {userId} = req.params;
    const entries = await Journal.find({user:userId}).sort({createdAt:-1});
    res.json(entries);
  } catch(err){ res.status(500).json({error:err.message}); }
};
