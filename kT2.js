let word = 'ооПриветаа'
let wordlower = word.toLocaleLowerCase()
let cleantext = ''
for (let char of wordlower){
    if (char !== 'а' && char !== 'о'){
        cleantext += char
    }
} 


console.log(cleantext)

let num = 60

for (let i = 0; i< num;i++){
    if (i % 3 === 0){
        console.log(i)
    } 
}

let num2 = 5
let output = ''
for (let i = 1; i<=num2;i++){
    output = ''
    for (let j = 1; j<=i;j++){
        output += j}
    console.log(output)
}

let num3 = 10

function factorial(n) {
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}

console.log(factorial(num3))

let poly = "lop"
let polylow = poly.toLocaleLowerCase().split('').reverse().join('')
if (polylow === poly) {
    console.log('Yes')
} else {
    console.log('no')
}