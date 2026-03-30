# scrabble-challenge
Building a scrabble word finder

Setup:

Download and install Node: https://nodejs.org/en/download

Clone the repository to folder
In a terminal, cd to that [folder]/scrabble-challenge
run: node scrabble.js

1. Enter the letter tiles of a possible rack (1-7 tiles).
2. Enter the optional word on the board

Letters in the rack should be alpha characters only (no numbers, special characters, emojis, etc)

Total amount of a particular letter cannot exceed the number of total scrabble tiles for that letter.  For instance, there is only 1 'z' available, so there cannot be 2 'z' tiles in your rack.  There also cannot be 1 'z' in your rack and 1 'z' in the board word.

This will calculate all combinations and permutations of letters from your rack while also adding the board word to the beginning and end of those combinations.  It will not take into account situations where the board word would appear in the middle of rack tiles.  For example, a board word of "age" and a rack of "engdp" will return "page" and "aged" but not "paged" or "engaged"

This also does not require a letter from the board word to be used in the resulting word as one would play in a real scrabble game.