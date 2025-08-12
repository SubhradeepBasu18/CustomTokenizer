# Custom Tokenizer

## Description

This project implements a custom tokenizer that learns vocabulary from a given corpus of text, handles both common and new words, and supports encoding/decoding of text based on token IDs. The tokenizer dynamically updates its vocabulary and saves the updated vocabulary into a JSON file. This approach is designed for lightweight text processing and works with simple rules for generating token IDs.

## Logic

### 1. **Vocabulary Initialization**:

* The tokenizer starts with a predefined set of common words, each assigned a unique ID. This set can be expanded to include any set of words that will be frequently used in a given corpus.

### 2. **Word ID Generation**:

* When a new word is encountered (one that isn't in the predefined vocabulary), the tokenizer generates a unique ID for the word based on its first letter's ASCII value and its length. This ensures that every word, even if new, gets a deterministic ID.
* The formula used for generating the ID is:

  ```javascript
  const generatedId = (firstLetterAscii + wordLength) % 1000;
  ```

  where `firstLetterAscii` is the ASCII value of the first letter of the word and `wordLength` is the length of the word.

### 3. **Encoding**:

* The input text is tokenized into words and punctuation using a regular expression.
* Each word is then mapped to its token ID using the vocabulary. If the word is not found in the vocabulary, a new ID is generated and the word is added to the vocabulary.
* The resulting token IDs are returned as an array.

### 4. **Decoding**:

* The token IDs are mapped back to their corresponding words using the `idToToken` mapping.
* If a token ID is not found in the vocabulary, it is replaced with `[UNK]` (unknown).

### 5. **Vocabulary Saving**:

* After encoding a new text, the vocabulary is saved to a JSON file. The saved JSON contains two mappings:

  * `tokenToId`: Mapping words to token IDs.
  * `idToToken`: Mapping token IDs back to words.
* This allows for persistent vocabulary storage and usage across different sessions or applications.

## Usage

### 1. **Installation**:

* Clone this repository to your local machine:

  ```bash
  git clone <repository-url>
  cd <repository-folder>
  ```
* Ensure you have Node.js installed. If not, download and install it from [Node.js official website](https://nodejs.org/).
* Install dependencies (in case there are any dependencies):

  ```bash
  npm install
  ```

### 2. **Running the Tokenizer**:

* The tokenizer is designed to process any text corpus and save the vocabulary as a JSON file.
* Example of how to use the tokenizer:

  ```javascript
  import { learnVocab, encode, decode, saveVocab } from './tokenizer';

  // Sample corpus (can be your input data)
  const corpus = [
      "Hello world, This is a test sentence.",
      "Hey there, the quick brown fox jumps over the lazy dog.",
      "I am testing this tokenizer. Hello world, Hello!"
  ];

  // Initialize and learn the vocabulary
  learnVocab(corpus);

  // Save the vocabulary to a file
  saveVocab('vocabulary.json');

  // Encoding a sentence (new words are added to vocabulary)
  const encoded = encode("Hello world, This is a red fox. I am too quick.");
  console.log("Encoded:", encoded);

  // Save the updated vocabulary to a new file
  saveVocab('vocabulary_updated.json');

  // Decoding the encoded sentence back to text
  const decoded = decode(encoded);
  console.log("Decoded:", decoded);
  ```

### 3. **Explanation of Example**:

* **learnVocab(corpus)**: This function learns the vocabulary from the provided corpus (array of sentences). It updates the `tokenToId` and `idToToken` mappings with both predefined and new words.
* **encode(text)**: This function takes the input text, tokenizes it, and returns an array of token IDs. Any new words encountered during encoding are added to the vocabulary.
* **decode(tokenIds)**: This function takes an array of token IDs and converts them back to the original words (or `[UNK]` if the ID doesn't exist in the vocabulary).
* **saveVocab(filename)**: This function saves the current vocabulary to a JSON file, making it available for later use.

### 4. **Example Output**:

* **Vocabulary saved**: `vocabulary.json` will contain the initial set of common words.
* **Encoded**: The output is an array of token IDs corresponding to each word in the sentence.

  ```javascript
  Encoded: [1, 7, 6, 3, 5, 19, 20, 9, 10, 21, 22]
  ```
* **Decoded**: The output will be the decoded sentence.

  ```javascript
  Decoded: Hello world, This is a red fox. I am too quick.
  ```

### 5. **Notes**:

* The vocabulary is dynamically updated whenever a new word is encountered during the encoding process. New words are assigned IDs based on the `generateIdForWord` function.
* The vocabulary is saved after each encoding step to ensure that it persists across sessions.

