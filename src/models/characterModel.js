//Array with characters "database"
let characters = [
    { id: 1, name: 'Luke Skywalker', role: 'Jedi' },
    { id: 2, name: 'Darth Vader', role: 'Sith Lord' },
    { id: 3, name: 'Leia Organa', role: 'Princess' }
];

// Variable to keep track of the next ID to assign
let nextId = 4;

function getAllCharacters() {
    return characters;
}
//console.log(getAllCharacters());

function getCharacterById(id) {
    //Use find() to search through the characters array
    //Return when id matches
    return characters.find(char => char.id === id);
}
//console.log(getCharacterById(2));

function createCharacter(character) {
    //Create new character with auto-generated id
    const newCharacter = {
        id: nextId++,
        name: character.name,
        role: character.role
    };
    //Add character to array
    characters.push(newCharacter);
    return newCharacter;
}
//console.log(createCharacter({ name: 'Han Solo', role: 'Smuggler' }));

//Export functions
module.exports = {
    getAllCharacters,
    getCharacterById,
    createCharacter
};
