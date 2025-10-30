const { parse } = require("path");

let characters = [
    { id: 1, name: 'Luke Skywalker', role: 'Jedi' },
    { id: 2, name: 'Darth Vader', role: 'Sith Lord' },
    { id: 3, name: 'Leia Organa', role: 'Princess' }
];

let nextId = 4;

function getAllCharacters() {
    return characters;
}
//console.log(getAllCharacters());

function getCharacterById(id) {
    return characters.find(char => char.id === parseInt(id));
}
//console.log(getCharacterById(2));

function createCharacter(character) {
    const newCharacter = {
        id: nextId++,
        name: character.name,
        role: character.role
    };
    characters.push(newCharacter);
    return newCharacter;
}
//console.log(createCharacter({ name: 'Han Solo', role: 'Smuggler' }));

module.exports = {
    getAllCharacters,
    getCharacterById,
    createCharacter
};
