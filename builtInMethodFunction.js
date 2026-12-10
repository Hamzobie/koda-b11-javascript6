//Mencari 20 Built-in method

//1. arr.concat()

const arr1 =["Bakso","Mie Ayam"]
const arr2 = ["Kwetiaw","Bakmi"]
const arr3 = arr1.concat(arr2)
console.log(arr3)

//2. arr.fill()

console.log(arr1.fill(6,1))

//3. arr.find()

console.log(arr2.find((search)=>search === "Bakmi"))

//4. arr.findIndex() 

console.log(arr2.findIndex((search)=>search === "Bakmi"))

//5. arr.flat()

let arr4 = [1,2,[4,[3]]] 
console.log(arr4.flat(2))

//6. arr.include()

console.log(arr1.includes("Bakso"))

//7. arr.pop() digunakan dalam menghapus elemen terakhir dari sebuah array yang nantinya returnnya berupa nilai yang dihapus

console.log(arr2.pop())

//8. arr.push()

const menu = arr2.push("Nasi Goreng")
console.log(menu)
console.log(arr2)

//9. arr.toSorted()

const arr5 = [5,1,2,2]
const urut = arr5.toSorted()

console.log(urut)

//10. arr.unshift()

console.log(arr2.unshift("Mie Bangka"))
console.log(arr2)

//11. str.toUpperCase()

const txt1 = "Bakso eNak"
console.log(txt1.toUpperCase())

//12. str.replace()

console.log(txt1.replace("Bakso", "Mie Ayam"))

//13. str.concat()

const txt2 = "Nasi"
const txt3 = "Goreng"
console.log(txt2.concat(" ", txt3))

//14. str.repeat()

console.log(txt2+txt3.repeat(4))

//15. str.endsWith()

console.log(txt2.endsWith("reng"))

//16. str.startsWith()

console.log(txt2.startsWith("Na"))

//17. str.toString()

console.log(arr5.toString())

//18. math.max()

const arr6 = [34,21,3,45,22]
console.log(Math.max(...arr6))

//19. str.padEnd()

console.log(txt3.padEnd(12,"."))

//20. str.toLowerCase()

console.log(txt1.toLowerCase())


// Mencari 5 Built-In Function

//1. eval()

console.log(eval("4/2"))

//2. isNaN()

let xy = 100
console.log(isNaN(xy))

//3. setTimeout()

setTimeout(() => {
    console.log("p")
}, 4000);

//4. typeof()

console.log(typeof("data"))

//5. parseInt() 

let seratus = "100"
console.log(parseInt(seratus))
