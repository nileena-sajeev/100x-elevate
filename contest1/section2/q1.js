/*
//Question 1
let users = [
  { user: "A", amount: 100 },
  { user: "B", amount: 200 },
  { user: "A", amount: 50 }
];
let res={};
for (let i = 0; i<users.length; i++) {
    let user = users[i].user;
    let amount = users[i].amount;

    if (res[user]) {
        res[user] += amount;
    } else {
        res[user] = amount;
    }
}

console.log(res);



//Question 2

let data= [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" }
];
let res= {};
for (let i = 0; i < data.length; i++) {
  res[data[i].id] = data[i].name;
}
console.log(res);



//Question 3

let data = { a: 0, b: null, c: "hello", d: undefined, e: 5 };
let res = {};
for (let [key, value] of Object.entries(data)) {
    if (value !=null && value != undefined && value != 0) {
        res[key] = value;
    }
}
console.log(res);



//Question 4

let roles={ admin:["read","write"], user:["read"], staff: ["write"]}
let checkRole = "user";
let action = "write";
console.log(roles[checkRole].includes(action));



//Question 5

let items = [
  { id: 1, category: "electronics", price: 100 },
  { id: 2, category: "clothes", price: 50 },
  { id: 3, category: "electronics", price: 200 }
];
let res={};
for (let i = 0; i < items.length; i++) {
  let category = items[i].category;

  if (res[category] === undefined || res[category] === null) {
    res[category] = items[i].price;
  } 
  else {
    res[category] += items[i].price;
  }
}
console.log(res);



//Question 6

let data = [
  { id: 1, name: "A" },
  { id: 2, name: "B" },
  { id: 1, name: "A" }
];
let res =[]; 
for (let i = 0; i < data.length; i++) {
  let dup = false;
  for (let j = 0; j < res.length; j++) {
    if (data[i].id === res[j].id && data[i].name === res[j].name) {
      dup = true;
      break;
    }
  }
  if (!dup) {
    res.push(data[i]);
  }
}
console.log(res);


*/

