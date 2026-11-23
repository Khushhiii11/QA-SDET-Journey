function greet(){
    console.log("Welcome to QA Automation!")
}

greet();
greet();
greet();

function runLoginTest (){
    console.log("Login Test Passed!")
}

console.log("Executing Login Test...")
runLoginTest()

function validatePayment(){
    console.log("Payment validation completed.")
}
console.log("Validating payment...");
validatePayment();

console.log("1");

function myTest() {
    console.log("2");
    console.log("3");
}

console.log("4");

myTest();

console.log("5");


function greet(name){
    console.log("Welcome " + name + "!")
}

greet("Khushi");
greet("Aarav");
greet("Priya");

function add(a,b){
    console.log(a+b) ;
}

add(2,3);
add(3,4);
add(5,6);

function runTest(testName, status){
    console.log("Test name : ",testName);
    console.log("Status: ",status);
}

runTest("Login Test" , "Passed");
runTest("Bio Test","Passed");
runTest("Payment Test","Passed")


function validatePayment(amount, paymentMethod){
    if(amount>0 && paymentMethod=="UPI"||paymentMethod=="Card"){
        console.log("Valid Payment")
    }
    else{
        console.log("Invlaid Payment")
    }
}

validatePayment(500,"UPI");
validatePayment(1000,"Card");
validatePayment(0,"UPI");
validatePayment(-200,"Card");
validatePayment(-500,"NetBanking");


function addition(a,b){
    return a+b;
}

const add1 = addition(2,4)
const add2 = addition(4,5)
const add3 = addition(5,6)
console.log(add1)
console.log(add2)
console.log(add3)

function isValidPayment(amount){
    return amount > 0
}

const paymentResult = validatePayment(500);

if (paymentResult) {
    console.log("Payment accepted");
} else {
    console.log("Payment rejected");
}
function isLoginSuccessful(statusCode){
    return statusCode==200;
}

const loginResult = isLoginSuccessful(200);

if (loginResult) {
    console.log("Login test passed");
} else {
    console.log("Login test failed");
}

function checkPayment(amount, paymentMethod){
    return amount>0 && (paymentMethod === "UPI" || paymentMethod === "Card");
}
const payment = checkPayment(500,"Card");
if (payment){
    console.log("Payment Accepted");
}else{
    console.log("Payment Rejected")
}


const mul = function(num1 , num2){
    return num1* num2;
}
const number = mul(5, 4);
console.log(number)


const addition1 = (a,b) => a+b;
const a =addition1(5,7);
console.log(a);

const isAdult = (age)=> {
    return age>=18;
}
const age1 = isAdult(22);
const age2 = isAdult(16);
console.log(age1);
console.log(age2);

const validateLogin = (statusCode)=>{
    return statusCode===200;
}

const stats=validateLogin(200);
const stats1=validateLogin(401);
const stats2=validateLogin(500);

console.log(stats)
console.log(stats1)
console.log(stats2)


const validatePayment1 = (amount,paymentMethod)=>{
    return amount>0 &&
    (paymentMethod=="UPI"||paymentMethod=="Card");
}

const pay = validatePayment1(1,"NB");
const pay1 = validatePayment1(0,"UPI");
const pay2 = validatePayment1(1000,"Card");

console.log(pay);
console.log(pay1);
console.log(pay2);

const numbers = [2, 5, 10];
const mult=numbers.map((num)=>
{
    return num * 3;
})
console.log(mult)

const names = ["aarav", "khushi", "priya"];

const upperNames = names.map((name) => {
    return name.toUpperCase();
});

console.log(upperNames);

const testNames = ["Login", "Payment", "Signup"];

const fullTestNames = testNames.map((name) => {
    return name + " Test Passed";
});

console.log(fullTestNames);

const numbe = [10, 25, 40, 55, 70, 85];
const fil=numbe.filter((filt)=>{
    return filt>40;
})
console.log(fil);
const fin=numbe.find((fi)=>{
    return fi>40;
})
console.log(fin);


const transactions = [
    { id: "TXN101", amount: 500, status: "Success" },
    { id: "TXN102", amount: 1500, status: "Failed" },
    { id: "TXN103", amount: 2500, status: "Success" },
    { id: "TXN104", amount: 800, status: "Failed" },
    { id: "TXN105", amount: 3000, status: "Success" }
];

const tran=transactions.filter((trans)=>{
    return trans.status==="Failed";
})
console.log(tran);
const transact=transactions.find((txn)=>{
    return txn.amount>1000;
})
console.log(transact);
const trans=transactions.filter((tran)=>{
    return tran.status==="Success"&& tran.amount>1000;
})
console.log(trans);
