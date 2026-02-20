// 1. Create and Access an Array :
// Create an array fruits with the values: "apple", "banana", "cherry".
// Access the second element of the array and print it.
// Output:
// "banana"

const fruits=["apple","banana","cherry"]
console.log(fruits[1]);

// ------------------------------------------------

// 2. Add and Remove Elements:  
// Create an array colors with the values: "red", "green", "blue".
// Perform the following:
// Add "yellow" to the end.
// Remove the first element.
// Add "purple" to the beginning.
// Output:
// ["purple", "green", "blue", "yellow"]

const colors=["red", "green", "blue"]
colors.push("yellow")
colors.shift()
colors.unshift("purple")
console.log(colors);

//  3. Calculate the Length of an Array  
// Create an array numbers with the values: [1, 2, 3, 4, 5].
// Print the length of the array.
// Output:5

const numbers=[1,2,3,4,5]
console.log(numbers.length);

// 4.  Sum of All Elements
// Write a function sumArray that takes an array of numbers as input and returns the sum of all elements.
// Output:
// console.log(sumArray([1, 2, 3, 4])); // Output: 10

const sumArray=(arr)=>{
    let sum=0;
    for(let i=0;i<arr.length;i++){
        sum+=arr[i];
    }
    return sum;
   
}
console.log(sumArray([1,2,3,4]));

// const arr=[1,2,3,4]
// const sumArray=arr.reduce((acc,num)=>acc+num,0)
// console.log(sumArray);


// 5.  Filter Even Numbers  
// Write a function filterEvenNumbers that takes an array of numbers and returns a new array containing only the even numbers.
// Output:
// console.log(filterEvenNumbers([1, 2, 3, 4, 5])); // Output: [2, 4]

const numbers2=[1,2,3,4,5]
const filterEvenNumbers=numbers2.filter((num)=>num%2===0)
console.log(filterEvenNumbers);

// 6. Reverse an Array  
// Write a function reverseArray that reverses the elements of an array without using the built-in reverse() method.
// Output:console.log(reverseArray([1, 2, 3, 4])); // Output: [4, 3, 2, 1]

const reverseArray=(arr)=>{
    const revArray=[]
    for(let i=arr.length-1;i>=0;i--){
        revArray.push(arr[i]);
        
    }
    return revArray;
}
console.log(reverseArray([1,2,3,4]));


// 7.  Remove Duplicates
// Write a function removeDuplicates that removes duplicate elements from an array.
// Output:
// console.log(removeDuplicates([1, 2, 3, 2, 4, 1])); // Output: [1, 2, 3, 4]

const removeDuplicates=(arr)=>{
//    const newarr=[];
   for(let i=0;i<arr.length;i++){
    for(let j=i+1;j<arr.length;j++){
           if(arr[i]===arr[j]){   
           arr.splice(j,1);
        
        }
    }
   }
   return arr
}

console.log(removeDuplicates([1,2,3,2,4,1]));


// 8.  Flatten a Multidimensional Array
// Write a function flattenArray that flattens a multidimensional array into a single array.
// Output:// console.log(flattenArray([[1, 2], [3, 4], [5]])); // Output: [1, 2, 3, 4, 5]

const flattenArray=(arr)=>{
    const newarr=[];
    for(let i=0;i<arr.length;i++){
        for(let j=0;j<arr[i].length;j++){
            newarr.push(arr[i][j]);
        }
      
    }
    return newarr;

}
console.log(flattenArray([[1,2],[3,4],[5]]));



// 9.  Transpose a Matrix

// Write a function transposeMatrix that transposes a 2D array (matrix).
// Output:
// const matrix = [
//   [1, 2, 3],
//   [4, 5, 6],
//   [7, 8, 9]
// ];
// console.log(transposeMatrix(matrix));
// Output:
// [
// [1, 4, 7],
// [2, 5, 8],
// [3, 6, 9]
// ]
const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];
const transposeMatrix=(matrix)=>{
    let transMatrix=[];
    for(let i=0;i<matrix.length;i++){
        let row=[];
        for(let j=0;j<matrix.length;j++){
          row.push(matrix[j][i])
        }
        transMatrix.push(row)
   }
    return transMatrix
}
console.log(transposeMatrix(matrix));

// 10.  Sorting Names
// Write a function sortNames that takes an array of names and sorts them alphabetically.
// Output:console.log(sortNames(["Alice", "Bob", "Charlie", "Eve"]));
// Output: ["Alice", "Bob", "Charlie", "Eve"]


const sortNames=(arr)=>{
    return arr.sort()
}
console.log(sortNames(["Charlie", "Alice", "Eve", "Bob"]));

// 11.  Find Common Elements
// Write a function findCommonElements that finds common elements between two arrays.
// Output:console.log(findCommonElements([1, 2, 3], [3, 4, 5])); // Output: [3]

// const findCommonElements=(arr)=>{
//     const newarr=[];
//     for(let i=0;i<1;i++){
//         for(let j=0;j<arr[i+1].length;j++){
//             if(arr[i][j]===arr[1][j]){
//                 newarr.push(arr[i][j]);
//             }
//         }

//     }
//     return newarr;

// }
// console.log(findCommonElements([1,2,3],[3,4,5]));


// 12.  Find Missing Numbers
// Write a function findMissingNumbers that finds missing numbers in a range.
// Output:
// console.log(findMissingNumbers([1, 3, 5, 6], 1, 6)); // Output: [2, 4]




