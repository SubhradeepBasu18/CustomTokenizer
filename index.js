import fs from 'fs';

// Predefined list of common words with their assigned IDs
const commonWords = {
    "hello": 1,
    "the": 2,
    "is": 3,
    "hey": 4,
    "a": 5,
    "this": 6,
    "world": 7,
    "test": 8,
    "i": 9,
    "am": 10,
    "you": 11,
    "we": 12,
    "they": 13,
    "can": 14,
    "and": 15,
    "not": 16,
    "be": 17,
    "do": 18,
};

let tokenToId = {};
let idToToken = {};

// Initialize the vocabulary with common words
function initializeVocab() {
    Object.keys(commonWords).forEach(token => {
        tokenToId[token] = commonWords[token];
        idToToken[commonWords[token]] = token;
    });
}

// Generate a unique ID for a word based on its first letter and length
function generateIdForWord(word) {
    const firstLetterAscii = word.charCodeAt(0);
    const wordLength = word.length;
    return (firstLetterAscii + wordLength) % 1000;
}

// Update the vocabulary with new words from the corpus
// If a word is not in the vocabulary, it will be assigned a new ID
function updateVocabWithNewWords(corpus) {
    corpus.forEach(text => {
        const tokens = tokenize(text);
        tokens.forEach(token => {
            if (!(token in tokenToId)) {
                let tokenId = generateIdForWord(token);
                while (idToToken[tokenId]) {
                    tokenId = (tokenId + 1) % 1000;
                }
                tokenToId[token] = tokenId;
                idToToken[tokenId] = token;
            }
        });
    });
}

function tokenize(text) {
    return text.match(/\w+|[^\w\s]+|\s+/g) || [];
}

function encode(text) {
    return tokenize(text).map(token => {
        let tokenId = tokenToId[token];
        if (!tokenId) {
            tokenId = generateIdForWord(token);
            while (idToToken[tokenId]) {
                tokenId = (tokenId + 1) % 1000;
            }
            tokenToId[token] = tokenId;
            idToToken[tokenId] = token;
        }
        return tokenId;
    });
}

function decode(tokenIds) {
    return tokenIds.map(id => idToToken[id] || '[UNK]').join('');
}

function saveVocab(filename) {
    const vocab = { tokenToId, idToToken };
    fs.writeFileSync(filename, JSON.stringify(vocab, null, 2), 'utf-8');
    // console.log(`Vocabulary saved to ${filename}`);
}

// Test the tokenizer with a sample corpus
const corpus = [
    "Hello world, This is a test sentence.",
    "Hey there, the quick brown fox jumps over the lazy dog.",
    "I am testing this tokenizer. Hello world, Hello!"
];

initializeVocab();
updateVocabWithNewWords(corpus);
// saveVocab('vocabulary.json');

const encoded = encode("Hello Earth, I am a Human being.");
// console.log("Encoded: ", encoded);

saveVocab('vocabulary.json');

const decoded = decode(encoded);
// console.log("Decoded: ", decoded);

export { tokenize, encode, decode, saveVocab, updateVocabWithNewWords, initializeVocab };