const nilai = [80, 92, 65, 88, 75]

let max = nilai[0]
let min = nilai[0]
let total = 0

for (let i = 0; i< nilai.length; i++){
    total += nilai[i]

if (nilai[i] > max) {
    max = nilai[i]
}else if (nilai[i] < min) {
    min = nilai[i]
}
}


const average = total / nilai.length;

console.log("nilai max", max)
console.log("nilai min", min)
console.log("nilai average", average)


