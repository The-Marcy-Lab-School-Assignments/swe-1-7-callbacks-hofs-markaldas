// Create callback functions for Higher-Order Functions:
const logEachValue = (arr) => {
  arr.forEach((currentValue, i) => {
    console.log(`Value: ${currentValue}, index: ${i}.`)
  })
};

const makePeopleHappy = (arr) => {
  arr.forEach((currentValue) => {
    currentValue.isHappy = true;
  });
};

const getEvenNumbers = (arr) => {
  return arr.filter((currentValue) => currentValue % 2 === 0)
};

const doubleEveryNumber = (arr) => {
  return arr.map((currentValue) => currentValue * 2)
};

const convertToBooleans = (arr) => {
  return arr.map((currentValue) => Boolean(currentValue))
};

console.log(convertToBooleans(['1', '2', '3', 'hello']));

// Create your own Higher Order Functions:
const myForEach = (arr, callback) => {
  for (let i = 0; i < arr.length; i++) {
    callback(arr[i]);
  }
};

const myMap = (arr, callback) => {
  const newArr = [];
  for (let i = 0; i < arr.length; i++) {
    newArr.push(callback(arr[i]));
  }
  return newArr;
};

const myFilter = (arr, callback) => {
  const newArr = [];
  for (let i = 0; i < arr.length; i++) {
    if (callback(arr[i])) {
      newArr.push(arr[i]);
    } else {
      continue
    }
  }
  return newArr;
};

const myFind = (arr, callback) => {

  for (let i = 0; i < arr.length; i++) {
    if (callback(arr[i])) {
      return arr[i];
    } else {
      continue;
    }
  }
};

// Use Array.sort() and provide the correct callback sorting function:
module.exports = {
  logEachValue,
  makePeopleHappy,
  getEvenNumbers,
  doubleEveryNumber,
  convertToBooleans,
  myForEach,
  myMap,
  myFind,
  myFilter,
};
