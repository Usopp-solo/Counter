let box = document.getElementById('box')

let students = [
    {
        name: 'Kutman',
        age: 14,
        id: 1
    },
    {
        name: 'Ahmet',
        age: 18,
        id: 2
    },
    {
        name: 'Azimbek',
        age: 20,
        id: 3
    },
    {
        name: 'Aktan',
        age: 16,
        id: 4
    }
]
box.innerHTML = students.map((student)=> {
    return `
    <h1>${student.name}</h1>
    <p>${student.age}</p>
    <span>${student.id}</span>
    `
})  

//===================================
let number = [1, 4, 5, 10]
let bayastan = number.map((item) => item * 2)
console.log(bayastan)

let numbers = [1,2,3,4,7]
box1.innerHTML = numbers.map((kutman) => kutman**2).join(' ----  ')


let admin = {
    name: 'Tilek',
    age: 16
}
admin.name = 'Salman'
admin['age'] = 18
delete admin.age

let user = {}
let car = new Object()
console.log(user)
console.log(car)

for (let i = 0; i <= 10; i++) {
    console.log(i)
}
for (let i = 0; i <= 10; i++) {
    for(let j = 0; j <= 5; j++) {
        console.log("i = ",i, "j = ",j)
    }
}

let array = []
for (let k = 1; k <= 20; k++) {
    array.push(k)
}
console.log(array)


let text = document.getElementById('text')
text.innerHTML = "<h2>Hello, Kutman</h2>"


let increment = document.getElementById('increment')
let count = document.getElementById('count')
let decrement = document.getElementById('decrement')
let multiply = document.getElementById('multiply')

let timer = 0
function plus() {
    timer++
    count.innerHTML = timer
}
increment.onclick = plus
function minus() {
    if (timer > 0) {
           timer--
    count.innerHTML = timer
    }
}
decrement.onclick = minus

let multiply1 = document.getElementById('multiply')
let span = document.getElementById('result')
multiply.onclick = function() {
    let number = + prompt("Введите число:")
    let result = timer * number
    span.innerHTML = "Результат: " + result
    return result
}