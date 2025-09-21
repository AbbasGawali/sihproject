const Resource = require('../models/Resource');

exports.addResource = async (req, res) => {
  try {
    const {title, description, url, language='en', tags=[]} = req.body;
    const r = await Resource.create({title, description, url, language, tags});
    res.json(r);
  } catch(err){ res.status(500).json({error:err.message}); }
};

exports.getResources = async (req, res) => {
  try {
    const resources = await Resource.find().sort({createdAt:-1});
    res.json(resources);
  } catch(err){ res.status(500).json({error:err.message}); }
};
