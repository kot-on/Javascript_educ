let num = 14

function checkelem(num){
    if (num % 7 === 0){
        return true
    } else {
        return false
    }
}
console.log(checkelem(num))
let array = [4,6,7,8,10]
let num2 = 8

function changeelem(array,num){
 for (let i in array){
    console.log(num2*array[i])
 }
}

changeelem(array,num2)

let array2 = ['5g','6h','015k','0','20','70']


function sumElems(array) {
  let sum = 0
  for (let item of array2) {
    let converted = Number(item)
    if (!isNaN(converted)) {
      sum += converted
    }
  }

  return sum;
}

console.log(sumElems(array2))

let array3 = [5,4,3,2,1]

function reverseindex(array){
    for (let i = 0; i < Math.floor(array.length / 2);i++){
        let temp = array[i]
        let lastIndex = array.length - 1 - i
        array[i] = array[lastIndex]
        array[lastIndex] = temp
    }
    return array
}
console.log(reverseindex(array3))

let array4 = [4, 6, 7, 4, 2, 3, 1, 2]

function checkElem(array, callback) {
    for (let elem of array) {
        if (callback(elem)) {
            return true
        }
    }
    return false
}

let result = checkElem(array4, (elem) => elem === 5)

console.log(result)