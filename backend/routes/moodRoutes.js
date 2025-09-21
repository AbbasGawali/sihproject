const express = require('express');
const router = express.Router();
const {addMood, getMoodByUser} = require('../controllers/moodController');

router.post('/', addMood);
router.get('/:userId', getMoodByUser);

module.exports = router;
