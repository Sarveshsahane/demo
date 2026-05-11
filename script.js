// let arr = [21,20,13,74,5];


// let newArr = arr.map(function(val){
//     if(val>10){
//         return val;
//     }
//     else{
//     }
// })

// console.log(newArr);



// let arr = [23,90,10,87,56,30,10,4,2,6,99];

// let newArr=arr.map(val=>{if (val>10) return val;});
// console.log(newArr);



// let fruit = ["apple","banana","guava"];

// fruit[1]=("Kiwi");
// fruit.push("Mango");
// fruit.unshift("Pineapple");
// console.log(fruit);



// let colors = ["Green","Yellow"];

// colors[1]=["Red","Blue"];
// console.log(colors);


// let num = [1,2,3,4,5];
// let a= num.filter(nums=>{if (nums > 2) return nums});
// console.log(a);


// let arr = [1,2,3,4,5];
// let a = arr.every(function(val){
//     return val%2 == 0;
// });
// console.log(a);


// let arr = [1,2,3,4,5];
// let a = arr.some(function(val){
//     return val > 2;
// });
// console.log(a);


// let countries = [8,1,2,3,4,5,6,7];
// countries.sort((a,b)=> a-b);
// console.log(countries);


// let obj = {
//     name: "sarvesh",
//     age:21,
//     eats: "Code",
// };

// let c = obj.eats;
// console.log(c);


const users = [
    {
        name: "Gopal",
        address: {
            city: "Pune",
            pin: 411009,
            location: {
                lat: 99.1,
                lng: 23.7,
            },
        }
    },
    {
        name: "Vidhi",
        address: {
            city: "Pune",
            pin: 411009,
            location: {
                lat: 99.1,
                lng: 23.7,
            },
        }
    },
    {
        name: "Sarvesh",
        address: {
            city: "nashik",
            pin: 422003,
            location: {
                lat: 19.1,
                lng: 93.7,
            },
        }
    }
];


let newArr = users.filter(function(items){
    if(items.address.city == "Pune"){
        return(items.name);
    }
}).map(items=>items.name)

console.log(newArr);



let arr = users.filter(function(items){
    if(items.address.city == "Pune"){
        return(items.name);
    }
}).map(items=>items.name)

console.log(arr);

console.log("Authentication feature");

 