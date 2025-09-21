const express = require('express');
const router = express.Router();
const {createEntry, getEntries} = require('../controllers/journalController');

router.post('/', createEntry);
router.get('/:userId', getEntries);

module.exports = router;
