const myEvery = (arr, callback) => {
  for (const value of arr) {
    if (callback(value)) {
      continue;
    } else {
      return false;
    }
  }
  return true;
};

const sortUsersBy = (users, sortingCallback) => {
  const newUsers = [...users]
  return newUsers.sort(sortingCallback);
};

const logEachName = (names) => {
  return names.forEach((element, i, arr) => console.log(element, i, arr));
};

const logEachUserBio = (users) => {
  return users.forEach((user) => console.log(user.bio));
};

module.exports = {
  myEvery,
  sortUsersBy,
  logEachName,
  logEachUserBio,
};
