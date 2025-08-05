// normal function

// function sum(a,b){
//     return a+b;
// }

// const ans =sum(1,2);
// console.log(ans);

// // arrow fns there mutiple type

// const sum =(a,b)=>{
//     return a+b;
// }

// app.get("/",(req,res)=>{

// })

// app.get("/",function(req,res){

// })


//  given array give me back a new array in whuch every value multiple by 2?
// [1,2,3,4,5]  input
// [1,4,9,16,25]  output

// // using map

// const input = [1,2,3,4,5];

// function transfrom(i){
//     return i*2;
// }

// const ans = input.map(transfrom)
// console.log(ans); 


// or simple

// const input = [1,2,3,4,5];


// const ans = input.map(function (i){
// return i*2;
// })

// console.log(ans); 

// in callback function 

// const input = [1,2,3,4,5];


// const ans = input.map( (i)=>{
// return i*2;
// })

// console.log(ans); 

// filtering
//  what if  i tell u , given an input array , give me back all even value from it

// normal method

// const arr=[1,2,3,4,5];

// const newArr=[];
// for(let i=0; i<arr.length; i){
//     if (arr[i]%2==0){
//     newArr.push(arr[i]);
// }
// }
// console.log(nweArr);

// using filter

// const arr=[1,2,3,4,5,6]


// function filterLogic(n){
//     if(n%2==0){
//         return true;
//     }else{
//         return false;
//     }
// }
// const ans =arr.filter(filterLogic);
// console.log(ans);

// or


const arr=[1,2,3,4,5,6]

const ans =arr.filter(function (n){
    if(n%2==0){
        return true;
    }else{
        return false;
    }
});
console.log(ans);