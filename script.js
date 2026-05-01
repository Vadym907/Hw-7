const num = [1, 2, 3]
num[1] = 10

const str = ["a", "b", "c"]
str[3] = 'd'

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
let sum = 0
for(let num of numbers) {
    sum += num
}

arr = [3, 2, 7, 5, 9]

for(let num of arr) {
    console.log(num)
}

const string = ['orange', 'banana', 'kiwi', 'apple', 'lemon']

for(let i = 0; i < string.length; i++) {
    if (string[i].length > 5) {
        console.log(string[i])
    } else {
        continue
    }
}

const array = [1, 3, 4, 6, 8, 11, 100, 33, 43, 10]
let count = 0
for(let num of array) {
    if (num > count) {
        count = num
    }
}

const evenNum = [1, 4, 6, 7, 5, 8, 10, 12, 9, 3]
for(let num of evenNum) {
    if (num % 2 > 0) {
        continue
    }
    console.log(num)
}