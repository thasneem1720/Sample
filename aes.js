var AES = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/index.js
  var index_exports = {};
  __export(index_exports, {
    decryptText: () => decryptText,
    encryptText: () => encryptText
  });

  // src/aesTables.js
  var sBox = [
    ["63", "7C", "77", "7B", "F2", "6B", "6F", "C5", "30", "01", "67", "2B", "FE", "D7", "AB", "76"],
    ["CA", "82", "C9", "7D", "FA", "59", "47", "F0", "AD", "D4", "A2", "AF", "9C", "A4", "72", "C0"],
    ["B7", "FD", "93", "26", "36", "3F", "F7", "CC", "34", "A5", "E5", "F1", "71", "D8", "31", "15"],
    ["04", "C7", "23", "C3", "18", "96", "05", "9A", "07", "12", "80", "E2", "EB", "27", "B2", "75"],
    ["09", "83", "2C", "1A", "1B", "6E", "5A", "A0", "52", "3B", "D6", "B3", "29", "E3", "2F", "84"],
    ["53", "D1", "00", "ED", "20", "FC", "B1", "5B", "6A", "CB", "BE", "39", "4A", "4C", "58", "CF"],
    ["D0", "EF", "AA", "FB", "43", "4D", "33", "85", "45", "F9", "02", "7F", "50", "3C", "9F", "A8"],
    ["51", "A3", "40", "8F", "92", "9D", "38", "F5", "BC", "B6", "DA", "21", "10", "FF", "F3", "D2"],
    ["CD", "0C", "13", "EC", "5F", "97", "44", "17", "C4", "A7", "7E", "3D", "64", "5D", "19", "73"],
    ["60", "81", "4F", "DC", "22", "2A", "90", "88", "46", "EE", "B8", "14", "DE", "5E", "0B", "DB"],
    ["E0", "32", "3A", "0A", "49", "06", "24", "5C", "C2", "D3", "AC", "62", "91", "95", "E4", "79"],
    ["E7", "C8", "37", "6D", "8D", "D5", "4E", "A9", "6C", "56", "F4", "EA", "65", "7A", "AE", "08"],
    ["BA", "78", "25", "2E", "1C", "A6", "B4", "C6", "E8", "DD", "74", "1F", "4B", "BD", "8B", "8A"],
    ["70", "3E", "B5", "66", "48", "03", "F6", "0E", "61", "35", "57", "B9", "86", "C1", "1D", "9E"],
    ["E1", "F8", "98", "11", "69", "D9", "8E", "94", "9B", "1E", "87", "E9", "CE", "55", "28", "DF"],
    ["8C", "A1", "89", "0D", "BF", "E6", "42", "68", "41", "99", "2D", "0F", "B0", "54", "BB", "16"]
  ];
  var invSBox = [
    ["52", "09", "6A", "D5", "30", "36", "A5", "38", "BF", "40", "A3", "9E", "81", "F3", "D7", "FB"],
    ["7C", "E3", "39", "82", "9B", "2F", "FF", "87", "34", "8E", "43", "44", "C4", "DE", "E9", "CB"],
    ["54", "7B", "94", "32", "A6", "C2", "23", "3D", "EE", "4C", "95", "0B", "42", "FA", "C3", "4E"],
    ["08", "2E", "A1", "66", "28", "D9", "24", "B2", "76", "5B", "A2", "49", "6D", "8B", "D1", "25"],
    ["72", "F8", "F6", "64", "86", "68", "98", "16", "D4", "A4", "5C", "CC", "5D", "65", "B6", "92"],
    ["6C", "70", "48", "50", "FD", "ED", "B9", "DA", "5E", "15", "46", "57", "A7", "8D", "9D", "84"],
    ["90", "D8", "AB", "00", "8C", "BC", "D3", "0A", "F7", "E4", "58", "05", "B8", "B3", "45", "06"],
    ["D0", "2C", "1E", "8F", "CA", "3F", "0F", "02", "C1", "AF", "BD", "03", "01", "13", "8A", "6B"],
    ["3A", "91", "11", "41", "4F", "67", "DC", "EA", "97", "F2", "CF", "CE", "F0", "B4", "E6", "73"],
    ["96", "AC", "74", "22", "E7", "AD", "35", "85", "E2", "F9", "37", "E8", "1C", "75", "DF", "6E"],
    ["47", "F1", "1A", "71", "1D", "29", "C5", "89", "6F", "B7", "62", "0E", "AA", "18", "BE", "1B"],
    ["FC", "56", "3E", "4B", "C6", "D2", "79", "20", "9A", "DB", "C0", "FE", "78", "CD", "5A", "F4"],
    ["1F", "DD", "A8", "33", "88", "07", "C7", "31", "B1", "12", "10", "59", "27", "80", "EC", "5F"],
    ["60", "51", "7F", "A9", "19", "B5", "4A", "0D", "2D", "E5", "7A", "9F", "93", "C9", "9C", "EF"],
    ["A0", "E0", "3B", "4D", "AE", "2A", "F5", "B0", "C8", "EB", "BB", "3C", "83", "53", "99", "61"],
    ["17", "2B", "04", "7E", "BA", "77", "D6", "26", "E1", "69", "14", "63", "55", "21", "0C", "7D"]
  ];
  var rcon = [
    ["01", "00", "00", "00"],
    ["02", "00", "00", "00"],
    ["04", "00", "00", "00"],
    ["08", "00", "00", "00"],
    ["10", "00", "00", "00"],
    ["20", "00", "00", "00"],
    ["40", "00", "00", "00"],
    ["80", "00", "00", "00"],
    ["1B", "00", "00", "00"],
    ["36", "00", "00", "00"]
  ];

  // src/encryption.js
  var secretKeyMatrics;
  var plainTextMatrics;
  var keyarray = [];
  var rconFlag = 0;
  function encryptText(inputText, secretKey) {
    keyarray = [];
    rconFlag = 0;
    changeTobytesArray(inputText);
    InitialkeyGeneration(secretKey);
    return encryptBlocks();
  }
  function changeTobytesArray(text) {
    const result = Array.from(new TextEncoder().encode(text));
    let sub = 16 - result.length % 16;
    for (let i = 0; i < sub; i++) {
      result.push(sub);
    }
    const hexArray = [];
    for (let i = 0; i < result.length; i += 16) {
      let block = [];
      for (let j = 0; j < 4; j++) {
        let row = [];
        for (let k = 0; k < 4; k++) {
          row.push(result[i + k * 4 + j].toString(16).padStart(2, "0"));
        }
        block.push(row);
      }
      hexArray.push(block);
    }
    plainTextMatrics = hexArray;
  }
  function changeKeyToMatrics(secretKey) {
    const result = Array.from(new TextEncoder().encode(secretKey));
    if (result.length !== 16) {
      throw new Error("AES-128 secret key must contain exactly 16 UTF-8 bytes.");
    }
    let keyMatrics = [];
    for (let j = 0; j < 4; j++) {
      let row = [];
      for (let k = 0; k < 4; k++) {
        row.push(result[k * 4 + j].toString(16).padStart(2, "0"));
      }
      keyMatrics.push(row);
    }
    return keyMatrics;
  }
  function subWord(word) {
    return word.map((byte) => {
      let row = parseInt(byte[0], 16);
      let column = parseInt(byte[1], 16);
      return sBox[row][column];
    });
  }
  function InitialkeyGeneration(secretKey) {
    secretKeyMatrics = changeKeyToMatrics(secretKey);
    keyarray.push(secretKeyMatrics);
    while (rconFlag < 10) {
      keyExpansion();
    }
  }
  function keyExpansion() {
    let previousKey = keyarray[rconFlag];
    let words = [];
    for (let column = 0; column < 4; column++) {
      let word = [];
      for (let row = 0; row < 4; row++) {
        word.push(previousKey[row][column]);
      }
      words.push(word);
    }
    let temp = [...words[3]];
    temp.push(temp.shift());
    temp = subWord(temp);
    let T = temp.map((element, index) => {
      let num1 = parseInt(element, 16);
      let num2 = parseInt(rcon[rconFlag][index], 16);
      return (num1 ^ num2).toString(16).padStart(2, "0");
    });
    let newWords = [];
    for (let i = 0; i < 4; i++) {
      let previousWord;
      if (i === 0) {
        previousWord = T;
      } else {
        previousWord = newWords[i - 1];
      }
      let newWord = words[i].map((element, index) => {
        let num1 = parseInt(element, 16);
        let num2 = parseInt(previousWord[index], 16);
        return (num1 ^ num2).toString(16).padStart(2, "0");
      });
      newWords.push(newWord);
    }
    let newKeyMatrix = [];
    for (let row = 0; row < 4; row++) {
      let currentRow = [];
      for (let column = 0; column < 4; column++) {
        currentRow.push(newWords[column][row]);
      }
      newKeyMatrix.push(currentRow);
    }
    keyarray.push(newKeyMatrix);
    rconFlag++;
  }
  function sBoxValues(matrics) {
    let sboxMatrics = [];
    for (let i = 0; i < matrics.length; i++) {
      let currBlock = [];
      for (let j = 0; j < 4; j++) {
        let currRow = matrics[i][j].map((byte) => {
          let row = parseInt(byte[0], 16);
          let column = parseInt(byte[1], 16);
          return sBox[row][column];
        });
        currBlock.push(currRow);
      }
      sboxMatrics.push(currBlock);
    }
    return sboxMatrics;
  }
  function shiftRows(state) {
    let shiftedState = [];
    for (let k = 0; k < state.length; k++) {
      let block = [];
      for (let i = 0; i < 4; i++) {
        let row = [...state[k][i]];
        for (let j = 0; j < i; j++) {
          row.push(row.shift());
        }
        block.push(row);
      }
      shiftedState.push(block);
    }
    return shiftedState;
  }
  function multiplyBy02(num) {
    let shifted = num << 1;
    if (num >= 128) {
      shifted = shifted ^ 27;
    }
    return shifted & 255;
  }
  function multiplyBy03(num) {
    return multiplyBy02(num) ^ num;
  }
  function mixColumns(state) {
    const mixColumnsMatrix = [
      ["02", "03", "01", "01"],
      ["01", "02", "03", "01"],
      ["01", "01", "02", "03"],
      ["03", "01", "01", "02"]
    ];
    let xoredMatrics = [];
    for (let k = 0; k < state.length; k++) {
      let outputBlock = Array.from({ length: 4 }, () => Array(4).fill("00"));
      for (let column = 0; column < 4; column++) {
        for (let i = 0; i < 4; i++) {
          let products = mixColumnsMatrix[i].map((element, index) => {
            let coefficient = parseInt(element, 16);
            let byte = parseInt(state[k][index][column], 16);
            if (coefficient === 1) return byte;
            if (coefficient === 2) return multiplyBy02(byte);
            if (coefficient === 3) return multiplyBy03(byte);
          });
          const total = products.reduce((accumulator, current) => accumulator ^ current);
          outputBlock[i][column] = total.toString(16).padStart(2, "0");
        }
      }
      xoredMatrics.push(outputBlock);
    }
    return xoredMatrics;
  }
  function xorWithKey(matrics, roundKeyIndex) {
    let output = [];
    for (let i = 0; i < matrics.length; i++) {
      let block = [];
      for (let j = 0; j < 4; j++) {
        let row = [];
        for (let k = 0; k < 4; k++) {
          let plainByte = parseInt(matrics[i][j][k], 16);
          let keyByte = parseInt(keyarray[roundKeyIndex][j][k], 16);
          let xorResult = plainByte ^ keyByte;
          row.push(xorResult.toString(16).padStart(2, "0"));
        }
        block.push(row);
      }
      output.push(block);
    }
    return output;
  }
  function encryptBlocks() {
    let state = xorWithKey(plainTextMatrics, 0);
    for (let round = 1; round <= 9; round++) {
      state = sBoxValues(state);
      state = shiftRows(state);
      state = mixColumns(state);
      state = xorWithKey(state, round);
    }
    state = sBoxValues(state);
    state = shiftRows(state);
    state = xorWithKey(state, 10);
    let cipherText = "";
    for (let block of state) {
      for (let column = 0; column < 4; column++) {
        for (let row = 0; row < 4; row++) {
          cipherText += block[row][column];
        }
      }
    }
    return cipherText;
  }

  // src/decryption.js
  var secretKeyMatrics2;
  var cipherTextMatrics;
  var keyarray2 = [];
  var rconFlag2 = 0;
  function decryptText(cipherText, secretKey) {
    keyarray2 = [];
    rconFlag2 = 0;
    changeCipherToMatrics(cipherText);
    InitialkeyGeneration2(secretKey);
    return decryptBlocks();
  }
  function changeCipherToMatrics(result) {
    if (result.length === 0 || result.length % 32 !== 0 || !/^[0-9a-fA-F]+$/.test(result)) {
      throw new Error("Ciphertext must be a valid hexadecimal string with complete 16-byte blocks.");
    }
    const hexArray = [];
    for (let i = 0; i < result.length; i += 32) {
      let block = [];
      for (let j = 0; j < 4; j++) {
        let row = [];
        for (let k = 0; k < 4; k++) {
          let position = i + (k * 4 + j) * 2;
          let byte = result.substring(position, position + 2).toLowerCase();
          row.push(byte);
        }
        block.push(row);
      }
      hexArray.push(block);
    }
    cipherTextMatrics = hexArray;
  }
  function changeKeyToMatrics2(secretKey) {
    const result = Array.from(new TextEncoder().encode(secretKey));
    if (result.length !== 16) {
      throw new Error("AES-128 secret key must contain exactly 16 UTF-8 bytes.");
    }
    let keyMatrics = [];
    for (let j = 0; j < 4; j++) {
      let row = [];
      for (let k = 0; k < 4; k++) {
        row.push(result[k * 4 + j].toString(16).padStart(2, "0"));
      }
      keyMatrics.push(row);
    }
    return keyMatrics;
  }
  function subWord2(word) {
    return word.map((byte) => {
      let row = parseInt(byte[0], 16);
      let column = parseInt(byte[1], 16);
      return sBox[row][column];
    });
  }
  function InitialkeyGeneration2(secretKey) {
    secretKeyMatrics2 = changeKeyToMatrics2(secretKey);
    keyarray2.push(secretKeyMatrics2);
    while (rconFlag2 < 10) {
      keyExpansion2();
    }
  }
  function keyExpansion2() {
    let previousKey = keyarray2[rconFlag2];
    let words = [];
    for (let column = 0; column < 4; column++) {
      let word = [];
      for (let row = 0; row < 4; row++) {
        word.push(previousKey[row][column]);
      }
      words.push(word);
    }
    let temp = [...words[3]];
    temp.push(temp.shift());
    temp = subWord2(temp);
    let T = temp.map((element, index) => {
      let num1 = parseInt(element, 16);
      let num2 = parseInt(rcon[rconFlag2][index], 16);
      return (num1 ^ num2).toString(16).padStart(2, "0");
    });
    let newWords = [];
    for (let i = 0; i < 4; i++) {
      let previousWord;
      if (i === 0) {
        previousWord = T;
      } else {
        previousWord = newWords[i - 1];
      }
      let newWord = words[i].map((element, index) => {
        let num1 = parseInt(element, 16);
        let num2 = parseInt(previousWord[index], 16);
        return (num1 ^ num2).toString(16).padStart(2, "0");
      });
      newWords.push(newWord);
    }
    let newKeyMatrix = [];
    for (let row = 0; row < 4; row++) {
      let currentRow = [];
      for (let column = 0; column < 4; column++) {
        currentRow.push(newWords[column][row]);
      }
      newKeyMatrix.push(currentRow);
    }
    keyarray2.push(newKeyMatrix);
    rconFlag2++;
  }
  function invSBoxValues(matrics) {
    let invSboxMatrics = [];
    for (let i = 0; i < matrics.length; i++) {
      let currBlock = [];
      for (let j = 0; j < 4; j++) {
        let currRow = matrics[i][j].map((byte) => {
          let row = parseInt(byte[0], 16);
          let column = parseInt(byte[1], 16);
          return invSBox[row][column];
        });
        currBlock.push(currRow);
      }
      invSboxMatrics.push(currBlock);
    }
    return invSboxMatrics;
  }
  function invShiftRows(state) {
    let shiftedState = [];
    for (let k = 0; k < state.length; k++) {
      let block = [];
      for (let i = 0; i < 4; i++) {
        let row = [...state[k][i]];
        for (let j = 0; j < i; j++) {
          row.unshift(row.pop());
        }
        block.push(row);
      }
      shiftedState.push(block);
    }
    return shiftedState;
  }
  function multiply(num, coefficient) {
    let result = 0;
    while (coefficient > 0) {
      if (coefficient & 1) {
        result = result ^ num;
      }
      let highBit = num & 128;
      num = num << 1 & 255;
      if (highBit) {
        num = num ^ 27;
      }
      coefficient = coefficient >> 1;
    }
    return result;
  }
  function invMixColumns(state) {
    const invMixColumnsMatrix = [
      ["0E", "0B", "0D", "09"],
      ["09", "0E", "0B", "0D"],
      ["0D", "09", "0E", "0B"],
      ["0B", "0D", "09", "0E"]
    ];
    let xoredMatrics = [];
    for (let k = 0; k < state.length; k++) {
      let outputBlock = Array.from({ length: 4 }, () => Array(4).fill("00"));
      for (let column = 0; column < 4; column++) {
        for (let i = 0; i < 4; i++) {
          let products = invMixColumnsMatrix[i].map((element, index) => {
            let coefficient = parseInt(element, 16);
            let byte = parseInt(state[k][index][column], 16);
            return multiply(byte, coefficient);
          });
          const total = products.reduce((accumulator, current) => accumulator ^ current);
          outputBlock[i][column] = total.toString(16).padStart(2, "0");
        }
      }
      xoredMatrics.push(outputBlock);
    }
    return xoredMatrics;
  }
  function xorWithKey2(matrics, roundKeyIndex) {
    let output = [];
    for (let i = 0; i < matrics.length; i++) {
      let block = [];
      for (let j = 0; j < 4; j++) {
        let row = [];
        for (let k = 0; k < 4; k++) {
          let cipherByte = parseInt(matrics[i][j][k], 16);
          let keyByte = parseInt(keyarray2[roundKeyIndex][j][k], 16);
          let xorResult = cipherByte ^ keyByte;
          row.push(xorResult.toString(16).padStart(2, "0"));
        }
        block.push(row);
      }
      output.push(block);
    }
    return output;
  }
  function decryptBlocks() {
    let state = xorWithKey2(cipherTextMatrics, 10);
    for (let round = 9; round >= 1; round--) {
      state = invShiftRows(state);
      state = invSBoxValues(state);
      state = xorWithKey2(state, round);
      state = invMixColumns(state);
    }
    state = invShiftRows(state);
    state = invSBoxValues(state);
    state = xorWithKey2(state, 0);
    let result = [];
    for (let block of state) {
      for (let column = 0; column < 4; column++) {
        for (let row = 0; row < 4; row++) {
          result.push(parseInt(block[row][column], 16));
        }
      }
    }
    let padding = result[result.length - 1];
    if (padding < 1 || padding > 16) {
      throw new Error("Wrong secret key or invalid ciphertext.");
    }
    for (let i = result.length - padding; i < result.length; i++) {
      if (result[i] !== padding) {
        throw new Error("Wrong secret key or invalid ciphertext.");
      }
    }
    result = result.slice(0, result.length - padding);
    return new TextDecoder("utf-8", { fatal: true }).decode(new Uint8Array(result));
  }
  return __toCommonJS(index_exports);
})();
