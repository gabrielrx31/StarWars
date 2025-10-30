//Import character model
const characterModel = require('../models/characterModel');

exports.getAllCharacters = (req, res) => {
    //Call model-function to get all characters
    const characters = characterModel.getAllCharacters();
    //Send characters as JSON response
    res.json(characters);
};

exports.getCharacterById = (req, res) => {
    //Get id from url parameters and convert to number
    //req.params comes as string sowe use parseInt
    const id = parseInt(req.params.id);
    //Call model-function to find character by id
    const character = characterModel.getCharacterById(id);

    //Check if character exists
    if (!character) {
        return res.status(404).json({ error: 'Character not found' });
    }
    //If found, send character as JSON response
    res.json(character);
};

exports.createCharacter = (req, res) => {
    //Get name and role from request body
    const { name, role } = req.body;
    //Input validation
    if (!name || !role) {
        return res.status(400).json({ error: 'Name and role are required' });
    }
    //Name must be at least 2 characters long
    if (name.length < 2) {
        return res.status(400).json({ error: 'Name must be at least 2 characters long' });
    }
    //Role must be one of the predefined roles
    const validRoles = ['Jedi', 'Sith', 'Rebel', 'Smuggler', 'Mandalorian'];
    if (!validRoles.includes(role)) {
        return res.status(400).json({ 
            error: 'Role must be one of the following:' + validRoles.join(', ')
        });
    }
    //Create new object with validated data
    const data = { name, role };
    //Call model-function to create new character
    const newCharacter = characterModel.createCharacter(data);
    //Send newly created character as JSON response
    res.json(newCharacter);
};