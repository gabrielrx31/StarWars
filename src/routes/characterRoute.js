//Import express and create router
const express = require('express');
const router = express.Router();
//Import path to handle file paths
const path = require('path');
//Import character controller
const characterController = require('../controllers/characterController');

router.get('/download/license', (req, res) => {
    //Find the file path
    const filePath = path.join(__dirname, '../../public/character-license.txt');
    //res.download sends file to browser as download
    res.download(filePath, 'character-license.txt', (err) => {
        //Error handling if download fails
        if (err) {
            res.status(500).json({ error: 'File download failed' });
        }
    });
});

//Special route to redirect to character with id 1 (Luke Skywalker)
router.get('/go-to-luke', (req, res) => {
    res.redirect('/characters/1');
});
//Routes
router.get('/', characterController.getAllCharacters);
router.get('/:id', characterController.getCharacterById);
router.post('/', characterController.createCharacter);

//Export routes to be used in app.js
module.exports = router;