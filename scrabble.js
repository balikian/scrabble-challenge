// include the fs module for reading in files
const fs = require('fs');
const readlineSync = require('readline-sync');

// load in dictionary file
const dictionaryFileContent = fs.readFileSync('dictionary.txt', 'utf-8');
const dictionary = new Set(dictionaryFileContent.split(/\r?\n/));

// load in letter value JSON
const letterDataFileContent = fs.readFileSync('letter_data.json', 'utf-8');
const letterData = JSON.parse(letterDataFileContent);

// handle inputs for rack and word on the board    
let rackString, boardString;

// test for letters and input of at least one and less than 8
while (
    !(rackString = readlineSync.question('Enter the tiles on your rack: ').toLowerCase()) || 
    rackString.length >= 8 || 
    !/^[a-zA-Z]+$/.test(rackString)) {
    console.log("please only enter 1-7 tiles and no numbers or special characters.\n");
}

// test for only letters
while(true) {
    boardString = readlineSync.question('What is the word on the board: ').toLowerCase();
    // test if boardString is only letters and at least 2 characters and in the dictionary or empty as no word is valid
    const isValid = (/^[a-zA-Z]*$/.test(boardString) && boardString.length >=2 && dictionary.has(boardString)) || boardString.length === 0; 
    
    if (isValid) {
        break;
    } else {
        console.log("Please only enter letters and valid words.  No numbers or special characters");
    }
}

//convert string to arrays
const rack = [...rackString];
const board = [...boardString];
// check tile counts between rack and board
const tileCount = getTileCounts([...rack, ...board]);
const tileCountCheck = compareTileCounts(tileCount, letterData);
// if not enough tiles, respond with error and exit
if (!tileCountCheck) {
    console.log("ERROR: there are not enough tiles for your rack to be valid");
    return;
}

// *********************************
// create words and check for values
// *********************************

const rackCombinations = getCombinations(rack);

// use a set to automatically filter out duplicates
const candidates = new Set();

for (const rackWord of rackCombinations) {
    // always include words made from just the rack tiles
    candidates.add(rackWord);
    // if there's a board word, also include combinations with it.  this leaves out words where the board word is in the middle of rack tiles.
    if (boardString.length > 0) {
        candidates.add(`${boardString}${rackWord}`);
        candidates.add(`${rackWord}${boardString}`);
    }
}

// calculate word values and find the highest scoring word
let highestValue = 0;
let highestWord = '';
for (const word of candidates) {
    if (word.length > 1 && dictionary.has(word)) {
        const wordValue = calculateWordValue(word, letterData);
        if (!highestWord || wordValue > highestValue || (wordValue === highestValue && word < highestWord)) {
            highestValue = wordValue;
            highestWord = word;
        }
    }
}

console.log(`\nHighest scoring word: ${highestWord}, Value: ${highestValue}\n`);

function getCombinations(rackLetters) {
    const results = new Set();
    function buildCombinations(index, currentCombo) {
        if (currentCombo.length > 0) {
            // Generate all permutations of the current combination
            const perms = getPermutations(currentCombo);
            for (const perm of perms) {
                // join the permuted array into a string and add to results
                results.add(perm.join(''));
            }
        }
        // iterate through the rack letters starting from the current index
        for (let i = index; i < rackLetters.length; i++) {
            // add the current letter and continue building combinations
            currentCombo.push(rackLetters[i]);
            buildCombinations(i + 1, currentCombo);
            // remove the last letter and try the next one
            currentCombo.pop();
        }
    }
    
    buildCombinations(0, []);
    return results;
}
// helper function to get all permutations of an array of letters (currentCombo)
function getPermutations(currentCombo) {
    const results = [];
    function permute(current, remaining) {
        // if no more letters to add, add the current permutation to results
        if (remaining.length === 0) {
            results.push([...current]);
            return;
        }
        // else 
        for (let i = 0; i < remaining.length; i++) {
            current.push(remaining[i]);
            // create a newRemaining array without the current letter
            const newRemaining = remaining.slice(0, i).concat(remaining.slice(i + 1));
            permute(current, newRemaining);
            current.pop();
        }
    }
    permute([], currentCombo);
    return results;
}

function calculateWordValue(word, letterData) {
    let value = 0;
    for (const letter of word) {
        value += letterData[letter].points;
    }
    return value;
}

function getTileCounts(tiles) {
    const counts = {};
    for (const letter of tiles) {
        // increment letter count if exists or set it to 0+1
        counts[letter] = (counts[letter] || 0) + 1;
    }
    return counts;    
}

function compareTileCounts(tileCount, letterData) {
    // if there aren't enough characters
    for (const [tile, count] of Object.entries(tileCount)) {
        if (count > letterData[tile].tiles) {
            return false;
        }
    }
    // else return true
    return true;
}
