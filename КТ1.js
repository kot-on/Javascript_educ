let price = 100
let range = "year"

if (range === 'day'){
    console.log(price, 'в день')
} else if (range === 'month'){
    console.log(price, 'в месяц')
} else{
    console.log(price, 'в год ')
}


let temp = 8
let weather = 'clear'


if (temp >= 25 && weather === 'clear' ) {
console.log('golf')} else if(temp >=10 && temp <= 24 || weather === 'cloudy'){
    console.log('bowling')
} else {
    console.log('hiking')
}

let a = 6
let b = 0
let sign = '/'

if (sign === '+' ) {
console.log(a+b)} 
else if(sign === '-'){
    console.log(a-b)
} else if(sign === '*'){
    console.log(a*b)
} else if (sign === '/' && b === 0){
    console.log('Делить на 0 нельзя')

} else{
    console.log(a/b)
}

let word = 'Прив'

if (Math.sqrt(word.length) % 1 === 0) {
    console.log('1')
} else{
    console.log('0')
}