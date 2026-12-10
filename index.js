// Tema : Aplikasi Gudang

const goods = ["Kompor","Selang Gas","Regulator"]

const goodsIn =(arr,good)=>{
    arr.unshift(good)
    return arr
}
//fix the counter leaks into global scope by adding let and replace i with x
const goodsInMan = (arr, good)=>{
    const container = [good]
    for(let x=0;x<arr.length;x++){
        container[x+1] = arr[x]
    }
    for(let y=0;y<container.length;y++){
        arr[y] = container[y]
    }
    return arr
}
//splice return without kulkas because the goodsInMan isnt adding into goods array so when
//goodsOut executed kulkas is not part of the output
const goodsOut = (arr, good)=>{
    const index = arr.indexOf(good);
    arr.splice(index,1);
    return arr
}

const goodsOutMan = (arr,good) =>{
    const container = []
    let index = 0
    for(let i=0;i<arr.length;i++){
        if(arr[i]!== good){
            container[index]=arr[i]
            index++
        }
    }
    for(let j=0;j<container.length;j++){
        arr[j] = container[j]
    }
    arr.length = arr.length-1
    return arr
}

console.log(goodsIn(goods,"Mesin Jahit"))
console.log(goodsInMan(goods, "Kulkas"))
console.log(goodsOut(goods,"Selang Gas"))
console.log(goodsOutMan(goods,"Kompor"))