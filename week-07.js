let price = 200;
let quantity = 3;
function calculateTotal(){
let result=price*quantity;
return result;
}
function discount(asal){
    let out= asal*10/100;
    let out2=asal-out;
    return out2;
}
let answer1=calculateTotal();
let answer2= discount(answer1);


console.log(answer1);
console.log(answer2);



function factorial(num) {
    let result=1;
    for (let i=1; i<= num; i++){
        result*=i;
    }
    return result;
}
console.log(factorial(5));



function welcome(name, family){
    console.log ("welcome "+name+" "+ family);
}
welcome("james", "smith");

// I hate functions
//N.R