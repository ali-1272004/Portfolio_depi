// function zeroesToEnd(arr){
//     if (arr.includes(0)){
//        return arr.filter(item=>{ return item !==0}).concat(arr.filter(item=>{ return item ===0}))  
//     }else{
//         return arr
//     }
// }
// console.log(zeroesToEnd([4,4,0,0,4]))

function sumDigProd(...num){
    let sum = num.reduce((acc,current)=> acc+current,0)

    function mult(num){
        let multiply = num.toString().split('').map(item => Number.parseInt(item)).reduce((acc,current)=> acc*current,1)
    if(multiply<10){
        return multiply
    }else{
        return mult(multiply)
    } }
    return mult(sum)
}
console.log(sumDigProd(16,28)) //6