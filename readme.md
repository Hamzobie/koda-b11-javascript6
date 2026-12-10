## Mencari 20 Built-in method


1. arr.concat() adalah method dalam array yang dapat digunakan untuk menggabungkan 2 array dengan mereturn
 hasil penggabungan 2 array tersebut
```js
const arr1 =["Bakso","Mie Ayam"]
const arr2 = ["Kwetiaw","Bakmi"]
const arr3 = arr1.concat(arr2)
console.log(arr3)
```
2. arr.fill() adalah method dalam arrya yang dapat digunakan untuk mengganti nilai elemen dalam range
 menjadi nilai statis dan mereturn array yang sudah dimodifikasi
```js
console.log(arr1.fill(6,1))
```
3. arr.find() adalah method array untuk mengambil nilai pertama yang memenuhii kondisi yang telah ditentukan
```js
console.log(arr2.find((search)=>search === "Bakmi"))
```
4. arr.findIndex() adalah method array untuk mengambil indeks dari nilai pertama yang memenuhi kondisi yang tela ditentukan
```js
console.log(arr2.findIndex((search)=>search === "Bakmi"))
```
5. arr.flat() dapat digunakan untuk merubah array nested menjadi array berururtan
```js
let arr4 = [1,2,[4,[3]]] 
console.log(arr4.flat(2))
```
6. arr.include() digunakan untuk menentukan value yang dicari apakah terdapat di dalam array
 nantinya menghasilkan return boolean
```js
console.log(arr1.includes("Bakso"))
```
7. arr.pop() digunakan dalam menghapus elemen terakhir dari sebuah array yang nantinya returnnya berupa nilai yang dihapus
```js
console.log(arr2.pop())
```
8. arr.push() digunakan dalam menambahkan elemen pada elemen terakhir pada array dan mereturn panjang array yang baru
```js
const menu = arr2.push("Nasi Goreng")
console.log(menu)
console.log(arr2)
```
9. arr.toSorted() digunakan untuk menghasilkan sebuah duplikasi dari sebuah array yang hasilnya array tersebut diurutkan
```js
const arr5 = [5,1,2,2]
const urut = arr5.toSorted()

console.log(urut)
```
10. arr.unshift() digunakan untuk menabahkah untuk menambahkan elemen kedalam array dibagian indeks ke 0 dan mereturn jumlah item terbaru dalam array
```js
console.log(arr2.unshift("Mie Bangka"))
console.log(arr2)
```
11. str.toUpperCase() digunakan untuk merubah semua huruf kecil dalam string menjadi huruf besar
```js
const txt1 = "Bakso eNak"
console.log(txt1.toUpperCase())
```
12. str.replace() digunakan untuk mengganti value string yang ditentukan dengan string baru yang juga telah ditentukan pula
```js
console.log(txt1.replace("Bakso", "Mie Ayam"))
```
13. str.concat() digunakan untuk menggabungkan 2 value string menjadi satu string utuh dan mereturn hasil utuhnya
```js
const txt2 = "Nasi"
const txt3 = "Goreng"
console.log(txt2.concat(" ", txt3))
```
14. str.repeat() digunakan untuk mengulang teks sebanyak nilai yang ditentukan dan hasilnya mereturn sebuah string yang berisi perulangan value string yang diulang
```js
console.log(txt2+txt3.repeat(4))
```
15. str.endsWith() digunakan untuk mengecek apakah sebuah string diakhiri oleh value yang ditentukan dan akan mereturn nilai boolean
```js
console.log(txt2.endsWith("reng"))
```
16. str.startsWith() digunakan untuk mengecek apakah sebuah string diawali oleh value yang telah ditentukan dan akan mereturn nilai boolean
```js
console.log(txt2.startsWith("Na"))
```
17. str.toString() digunakan untuk mengubah value bertipe data selain string menjadi string
```js
console.log(arr5.toString())
```
18. math.max() digunakan untuk mencari nilai tertinggi dari barisan angka dan nilai returnnya adalah angka terbesar
```js
const arr6 = [34,21,3,45,22]
console.log(Math.max(...arr6))
```
19. str.padEnd() digunakan untuk menambahkan padding pada akhir string sesuai dengan yang telah ditentukan hasilnya return string yang telah diberi padding
```js
console.log(txt3.padEnd(12,"."))
```
20. str.toLowerCase() digunakan untuk mengubah huruf besar yang ada dalam string menjadi huruf kecil dan mereturn string yang telah diubah
```js
console.log(txt1.toLowerCase())
```
## Mencari 5 Built-In Function

1. eval() adalah function javascript yang menghitung value angka dalam bentuk string dalam javascript menjadi hasil operasinya
```js
console.log(eval("4/2"))
```
2. isNaN() adalah function untuk mengecek apakah sebuah value vernilai NaN dan mereturn dalam bentuk boolean
```js
let xy = 100
console.log(isNaN(xy))
```
3. setTimeout() digunakan untuk menunda menjalankan kode dalam callback dengan menunggu waktu yang telah ditentukan
```js
setTimeout(() => {
    console.log("p")
}, 4000);
```
4. typeof() adalah function untuk mendapatkan tipe data dari sebuah value dan mereturn tipe data dalam bentuk string
```js
console.log(typeof("data"))
```
5. parseInt() adalah function untuk mengubah angka bertipe data string menjadi angka dengan tipe data number
```js
let seratus = "100"
console.log(parseInt(seratus))
```