const express = require('express');
const router = express.Router();
const path = require('path');
const characterController = require('../controllers/characterController');

router.get('/download/license', (req, res) => {
    const filePath = path.join(__dirname, '../../public/character-license.txt');
    res.download(filePath, 'character-license.txt', (err) => {
        if (err) {
            res.status(500).json({ error: 'File download failed' });
        }
    });
});

router.get('/go-to-luke', (req, res) => {
    res.redirect('/characters/1');
});

router.get('/', characterController.getAllCharacters);
router.get('/:id', characterController.getCharacterById);
router.post('/', characterController.createCharacter);

module.exports = router;