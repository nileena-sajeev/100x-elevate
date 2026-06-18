/*
1.Student Score transformation
const students = [
  { name: "Aman", marks: 78 },
  { name: "Riya", marks: 91 },
  { name: "Kabir", marks: 65 }
];
const result = students.map(student => {
  let grade;

  if (student.marks >= 90) {
    grade = "A";
  } else if (student.marks >= 70) {
    grade = "B";
  } else {
    grade = "C";
  }
  return {
    name: student.name.toUpperCase(),
    grade: grade
  };
});

console.log(result);

//2.Filter expensive products
const products= [
  { name:"Laptop", price:80000 },
  { name:"Mouse", price:500 },
  { name:"Monitor", price:15000 },
  { name:"Keyboard", price:1200 }
];

console.log(products.filter(n=> n.price>5000))


//3. Find Duplicate Users
const users= [
  { id:1, email:"a@test.com" },
  { id:2, email:"b@test.com" },
  { id:3, email:"a@test.com" },
  { id:4, email:"c@test.com" }
];
let counter={}
users.forEach((user)=>{
  if(counter[user.email]){
    counter[user.email]++
  }
  else{
    counter[user.email]=1
  }
})
let ansArray=users.filter((user)=>{
  return counter[user.email]>1
})
console.log(ansArray)

//console.log(users.filter(n=>users.filter(t=>t.email==n.email).length>1))



//4. Group Students By Branch

const students = [
  { name: "A", branch: "CSE" },
  { name: "B", branch: "ECE" },
  { name: "C", branch: "CSE" },
  { name: "D", branch: "ME" }
];
let b = {};
students.forEach((stud) => {
  if (!b[stud.branch]) {
    b[stud.branch] = [];
  }

  b[stud.branch].push(stud.name);
});
console.log(b);



//5. Flatten Orders

const users= [
  {
    name:"Aman",
    orders: ["Laptop","Mouse"]
  },
  {
    name:"Riya",
    orders: ["Keyboard"]
  }
];

console.log(users.flatMap(n=>n.orders));




//6. Most Purchased Product

const orders = [
  "Laptop",
  "Mouse",
  "Laptop",
  "Keyboard",
  "Laptop",
  "Mouse"
];

let bc = {};

orders.forEach((od) => {
  if (!bc[od]) {
    bc[od] = 0;
  }
  bc[od]++;
});

let res = {};
let maxCount = 0;
let maxProduct = "";

for (let product in bc) {
  if (bc[product] > maxCount) {
    maxCount = bc[product];
    maxProduct = product;
  }
}
res.product = maxProduct;
res.count = maxCount;

console.log(res);



//7. Deep Object Filtering

const users= [
  {
    name:"Aman",
    posts: [
      { title:"JS", likes:50 },
      { title:"React", likes:10 }
    ]
  },
  {
    name:"Riya",
    posts: [
      { title:"Node", likes:80 }
    ]
  }
];
*/

const nums= [1,2,3,4];

const result=nums.map(n=>n*2)

console.log(result);
