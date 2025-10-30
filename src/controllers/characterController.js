const characterModel = require('../models/characterModel');

exports.getAllCharacters = (req, res) => {
    const characters = characterModel.getAllCharacters();
    res.json(characters);
};

exports.getCharacterById = (req, res) => {
    const id = parseInt(req.params.id);
    const character = characterModel.getCharacterById(id);

    if (!character) {
        return res.status(404).json({ error: 'Character not found' });
    }

    res.json(character);
};

exports.createCharacter = (req, res) => {
    const { name, role } = req.body;
    if (!name || !role) {
        return res.status(400).json({ error: 'Name and role are required' });
    }

    if (name.length < 2) {
        return res.status(400).json({ error: 'Name must be at least 2 characters long' });
    }

    const validRoles = ['Jedi', 'Sith', 'Rebel', 'Smuggler', 'Mandalorian'];
    if (!validRoles.includes(role)) {
        return res.status(400).json({ 
            error: 'Role must be one of the following:' + validRoles.join(', ')
        });
    }

    const data = { name, role };
    const newCharacter = characterModel.createCharacter(data);
    res.json(newCharacter);
};