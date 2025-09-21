const express = require('express');
const router = express.Router();
const {addResource, getResources} = require('../controllers/resourceController');

router.post('/', addResource);
router.get('/', getResources);

module.exports = router;
