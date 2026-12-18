const sum = (a1,a2) =>{
    return a1+a2;
}
console.log (sum(5,6));

const SUM = (b1,b2) => b1+b2;
console.log (sum(5,6));

const str = () => "javascript is harrrrrd";
console.log (str());

const myName = (name) => "Hello"+" "+name+"!";
console.log (myName("Nazanin"));

var checkNumber = (number) => {
    if (number %2 === 0) {
        return "even";
    }
    else {
        return "odd";
    }
}
console.log (checkNumber(12));

const calculatePrice = (price,discount) => price - discount;
console.log (calculatePrice(200,50));
