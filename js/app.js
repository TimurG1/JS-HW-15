const calculateTotalBalance = (users) => {
  return users.reduce((total, user) => (total += user.balance), 0);
};

// console.log(calculateTotalBalance(users)); // 20916

const getUsersWithFriend = (users, friendName) => {
  return users
    .filter((user) => user.friends.includes(friendName))
    .map((user) => user.name);
};

const users = [
  {
    name: "Sharlene Bush",
    friends: ["Briana Decker", "Goldie Gentry"],
  },
  {
    name: "Sheree Anthony",
    friends: ["Briana Decker", "Goldie Gentry"],
  },
  {
    name: "Elma Head",
    friends: ["Goldie Gentry"],
  },
  {
    name: "Carey Barr",
    friends: ["Blackburn Dotson"],
  },
];

console.log(getUsersWithFriend(users, "Briana Decker")); // [ 'Sharlene Bush', 'Sheree Anthony' ]
console.log(getUsersWithFriend(users, "Goldie Gentry")); // [ 'Elma Head', 'Sheree Anthony' ]

const getNamesSortedByFriendsCount = (users) => {
  const copyUsers = [...users]
    .sort((a, b) => a.friendsCount - b.friendsCount)
    .map((user) => user.name);
  return copyUsers;
};

const users1 = [
  { name: "Moore Hensley", friendsCount: 1 },
  { name: "Sharlene Bush", friendsCount: 2 },
  {
    name: "Elma Head",
    friendsCount: 3,
  },
  {
    name: "Carey Barr",
    friendsCount: 4,
  },
  {
    name: "Blackburn Dotson",
    friendsCount: 5,
  },
  {
    name: "Sheree Anthony",
    friendsCount: 6,
  },
  {
    name: "Ross Vazquez",
    friendsCount: 7,
  },
];
console.log(getNamesSortedByFriendsCount(users1));
// [ 'Moore Hensley', 'Sharlene Bush', 'Elma Head', 'Carey Barr', 'Blackburn Dotson', 'Sheree Anthony', 'Ross Vazquez' ]

const getSortedUniqueSkills = (users) => {
  return users
    .reduce((acc, user) => acc.concat(user.skills), [])
      .filter((skill, index, arr) => arr.indexOf(skill) === index )
      .sort((a, b) => a.localeCompare(b))
};

const users3 = [
  {
    name: "User1",
    skills: ["lorem", "ipsum", "dolor", "amet", "elit"],
  },
  {
    name: "User2",
    skills: ["ipsum", "tempor", "nulla", "amet", "culpa"],
  },
  {
    name: "User3",
    skills: ["adipisicing", "elit", "ipsum", "veniam", "ex"],
  },
  {
    name: "User4",
    skills: ["commodo", "mollit", "non", "nostrud", "proident"],
  },
  {
    name: "User5",
    skills: ["anim", "irure", "laborum", "tempor", "velit"],
  },
];
console.log(getSortedUniqueSkills(users3));
// [ 'adipisicing', 'amet', 'anim', 'commodo', 'culpa', 'elit', 'ex', 'ipsum', 'irure', 'laborum', 'lorem', 'mollit', 'non', 'nostrud', 'nulla', 'proident', 'tempor', 'velit', 'veniam' ]
