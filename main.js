// Hashing 

// Without hashing:
// Find if number exists → O(n)

// With hashing:
// Find if number exists → O(1)

// [3,7,2,9,4] Does 7 exist in the array? 
// Using normal search → how many checks might we need in the worst case? 
// it require 5 checks (if 7 is the last element or not present at all)

// but with hasing 
// we can create a hash table (or hash map) where the keys are the numbers and the values are their indices or simply true to indicate their presence.

// For example, we can create a hash table like this:
// {
//   3: true,
//   7: true,
//   2: true,
//   9: true,
//   4: true
// }

// Now, to check if 7 exists in the array, we can simply look it up in the hash table:
// if (hashTable[7]) {
//   console.log("7 exists in the array");
// } else {
//   console.log("7 does not exist in the array");
// }

// This lookup operation is O(1) on average, meaning it takes constant time regardless of the size of the array.

// Real world use case of hashing
// Hash maps are used in:

// • login systems (checking usernames)
// • caching systems
// • databases
// • compilers
// • routing tables
// • recommendation systems

// Many large systems rely on fast lookups.

// Imagine a login system with 100 million users.

// without hashing 
// check username one by one
// worst case 100,000,000 comparisons

// with hasing 
// jump directly to the username


// Just 1 lookup.
// That’s why hash maps are one of the most important data structures in computer science.

// Pattern Recognition

// When you see problems like:
// 	•	“Check if an element exists”
// 	•	“Count frequencies”
// 	•	“Find duplicates”
// 	•	“Two numbers that sum to target”

// Your brain should think:
// use Hash Map

// Big Pattern Your Brain Should Recognize

// When you see problems like:
// 	•	duplicates
// 	•	counting elements
// 	•	frequency of numbers
// 	•	checking if something exists

// Your brain should think:
// use Hash Map

// [4,2,7,4,9,2]
// Question:
// Which numbers appear more than once in the array?

// Start with an empty set:
// {}
// 4 → not seen → store
// {4}
// 2 → not seen → store
// {4, 2}
// 7 → not seen → store
// {4, 2, 7}
// 4 → seen before → duplicate
// {4, 2, 7} (duplicate: 4)
// 9 → not seen → store
// {4, 2, 7, 9}
// 2 → seen before → duplicate
// {4, 2, 7, 9} (duplicates: 4, 2)

// Answer: The numbers that appear more than once in the array are 4 and 2.

// [2,6,4,5]
// target 10
// use hashing map

// formula is 
// target - current_number = needed 

// Start with an empty hash map:
// {}
// 2 → needed: 10 - 2 = 8 → not in hash map → store 2
// {2: true}
// 6 → needed: 10 - 6 = 4 → not in hash map → store 6
// {2: true, 6: true}
// 4 → needed: 10 - 4 = 6 → found in hash map → pair found (6,4)
// Answer: The two numbers that sum to the target are 6 and 4.

// You now understand major algorithm foundations:

// ✔ Big-O intuition
// ✔ Binary search
// ✔ Recursion basics
// ✔ Merge sort logic
// ✔ Two pointers
// ✔ Sliding window
// ✔ Hashing for fast lookup

// This is the core toolkit of algorithmic thinking.