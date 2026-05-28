let phones = [ 
    '590.423.4568', 
    '650.124.7234', 
    '650.507.9879', 
    '011.44.1343.529268', 
    '011.44.1344.478968', 
    '011.44.1644.429267', 
    '11.44.1343.52', 
    '11.44.1643.52']

function cipherphone(phones){
    let arr = []
  for (let i in phones){
  let lastDot=phones[i].lastIndexOf('.')
  let res = phones[i].slice(0, lastDot + 2)+ '****';
  arr.push(res)
  }
  return arr
}

console.log(cipherphone(phones))

let card = [
'4000 0012 0056 9499',
'4000 0013 5456 7379',
'4000 0014 1456 9869',
'4000 0015 3466 7859',
'4000 0016 3556 6899',
'4000 0017 4456 4699']

function ciphercard(card){
  let arr = []
  for (let i in card){
    let temp = card[i].split(" ")
    temp.splice(1,2,"*****")
    let res = temp.join("")
    arr.push(res)
    // Заменить 2 части на * и собрать в одну строку
  }
  return arr
}

console.log(ciphercard(card))

let prices = [ 
    'Цена товара - 1200$', 
    'Стоимость - 500$', 
    'Цена не определена', '9999',
    'Ценовая категория - больше 300$',
    'Цена за услугу 500 EUR',
    '150$',
]

function getinfo(prices){
  let res= 0;
  let res2=0;
  let arr = []
    for (let i in prices){
      if (prices[i].startsWith("Цена") === true){
        res += 1
      }
      if (prices[i].endsWith('$')){
        res2 +=1
      }
    }
    arr.push(res)
    arr.push(res2)
    return arr
}
console.log(getinfo(prices))

function kingsayd(sentence){
  let res;
  if (sentence.startsWith("Король сказал") === true){
    res = console.log(sentence)
  } else {
    res = console.log("Король сказал", sentence)
  }
}
kingsayd("Сегодня отличная погода")

const date = new Date();
const days = ['ВС', 'ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ'];
const dayNumber = date.getDay();
const dayName = days[dayNumber];

function IsitFriday(){
    let res;
    if (dayNumber === 5){
      res = 'Сегодня пятница!'
    } else if (dayNumber === 6){
       res = 'Пятница была вчера'
    } else if (dayNumber === 4){
      res = 'Пятница будет завтра'
    } else {
        res = `До пятницы ${5 - dayNumber} дней`
    }
    return res
}


console.log(IsitFriday());