const clearButton = document.getElementById("clear");
const squareRootButton = document.getElementById("square-root");
const divideButton = document.getElementById("divide");
const deleteButton = document.getElementById("delete");
const sevenButton = document.getElementById("seven");
const eightButton = document.getElementById("eight");
const nineButton = document.getElementById("nine");
const addButton = document.getElementById("add");
const fourButton = document.getElementById("four");
const fiveButton = document.getElementById("five");
const sixButton = document.getElementById("six");
const subtractButton = document.getElementById("subtract");
const oneButton = document.getElementById("one");
const twoButton = document.getElementById("two");
const threeButton = document.getElementById("three");
const multiplyButton = document.getElementById("multiply");
const dotButton = document.getElementById("dot");
const zeroButton = document.getElementById("zero");
const equalsButton = document.getElementById("equals");
const resultDisplay = document.getElementById("result");

let num1 = "0";
let num2 = "0";
let operator = "";
let result;              

//           -------Square Root button ----------  
squareRootButton.addEventListener("click", function() {
    operator = '√';
});

//           -------Divide button ----------  
divideButton.addEventListener("click", function() {
    operator = '/';
});

//           -------Delete button ----------  
deleteButton.addEventListener("click", function() {
    if(operator){
        num2 = num2.slice(0, -1);
        console.log(`num2=${num2}`);
    }
    else{
        num1 = num1.slice(0, -1);
        console.log(`num1=${num1}`);
    }
    resultDisplay.innerText = operator ? num2 : num1;
});

//           -------Seven button ----------
sevenButton.addEventListener("click", function() {
    if(operator){
        if(num2 === '0'){
            num2='7'
        }
        else{
            num2 += '7';
        }
        console.log(`num2=${num2}`);
        resultDisplay.innerText = num2;
    }
    else{
        if(num1 === '0'){
            num1='7'
        }
        else{
            num1 += '7';
        }
        console.log(`num1=${num1}`);
        resultDisplay.innerText = num1;
    }
});

//           -------Eight button ----------
eightButton.addEventListener("click", function() {
    if(operator){
        if(num2 === '0'){
            num2='8'
        }
        else{
            num2 += '8';
        }
        console.log(`num2=${num2}`);
        resultDisplay.innerText = num2;
    }
    else{
        if(num1 === '0'){
            num1='8'
        }
        else{
            num1 += '8';
        }
        console.log(`num1=${num1}`);
        resultDisplay.innerText = num1;
    }
});

//           -------Nine button ----------
nineButton.addEventListener("click", function() {
    if(operator){
        if(num2 === '0'){
            num2='9'
        }
        else{
            num2 += '9';
        }
        console.log(`num2=${num2}`);
        resultDisplay.innerText = num2;
    }
    else{
        if(num1 === '0'){
            num1='9'
        }
        else{
            num1 += '9';
        }
        console.log(`num1=${num1}`);
        resultDisplay.innerText = num1;
    }
});

//           -------Add button ----------
addButton.addEventListener("click", function() {
    operator = '+';
});

//           -------four button ---------- 
fourButton.addEventListener("click", function() {
    if(operator){
        if(num2 === '0'){
            num2='4'
        }
        else{
            num2 += '4';
        }
        console.log(`num2=${num2}`);
        resultDisplay.innerText = num2;
    }
    else{
        if(num1 === '0'){
            num1='4'
        }
        else{
            num1 += '4';
        }
        console.log(`num1=${num1}`);
        resultDisplay.innerText = num1;
    }
});

//           -------Five button ---------- 
fiveButton.addEventListener("click", function() {
    if(operator){
        if(num2 === '0'){
            num2='5'
        }
        else{
            num2 += '5';
        }
        console.log(`num2=${num2}`);
        resultDisplay.innerText = num2;
    }
    else{
        if(num1 === '0'){
            num1='5'
        }
        else{
            num1 += '5';
        }
        console.log(`num1=${num1}`);
        resultDisplay.innerText = num1;
    }
});

//           -------Six button ---------- 
sixButton.addEventListener("click", function() {
    if(operator){
        if(num2 === '0'){
            num2='6'
        }
        else{
            num2 += '6';
        }
        console.log(`num2=${num2}`);
        resultDisplay.innerText = num2;
    }
    else{
        if(num1 === '0'){
            num1='6'
        }
        else{
            num1 += '6';
        }
        console.log(`num1=${num1}`);
        resultDisplay.innerText = num1;
    }
});

//           -------Subtract button ----------
subtractButton.addEventListener("click", function() {
    operator = '-';
});

//           -------One button ---------- 
oneButton.addEventListener("click", function() {
    if(operator){
        if(num2 === '0'){
            num2='1'
        }
        else{
            num2 += '1';
        }
        console.log(`num2=${num2}`);
        resultDisplay.innerText = num2;
    }
    else{
        if(num1 === '0'){
            num1='1'
        }
        else{
            num1 += '1';
        }
        console.log(`num1=${num1}`);
        resultDisplay.innerText = num1;
    }
});

//           -------Two button ---------- 
twoButton.addEventListener("click", function() {   
    if(operator){
        if(num2 === '0'){
            num2='2'
        }
        else{
            num2 += '2';
        }
        console.log(`num2=${num2}`);
        resultDisplay.innerText = num2;
    }
    else{
        if(num1 === '0'){
            num1='2'
        }
        else{
            num1 += '2';
        }
        console.log(`num1=${num1}`);
        resultDisplay.innerText = num1;
    }
});

//           -------Three button ---------- 
threeButton.addEventListener("click", function() {
    if(operator){
        if(num2 === '0'){
            num2='3'
        }
        else{
            num2 += '3';
        }
        console.log(`num2=${num2}`);
        resultDisplay.innerText = num2;
    }
    else{
        if(num1 === '0'){
            num1='3'
        }
        else{
            num1 += '3';
        }
        console.log(`num1=${num1}`);
        resultDisplay.innerText = num1;
    }
});

//           -------Multiply button ---------- 
multiplyButton.addEventListener("click", function() {
    operator = '*';
});

//           -------Dot button ---------- 
dotButton.addEventListener("click", function() {
   if(operator){
                if(num2 === '0'){
                    num2+='.'
                    console.log(`num2=${num2}`);
                }
                else if(!num2.includes('.')){
                    num2 += '.';
                    console.log(`num2=${num2}`);
                }
            }
            else{
                if(num1 === '0'){
                    num1+='.'
                    console.log(`num1=${num1}`);
                }
                else if(!num1.includes('.')){
                    num1 += '.';
                    console.log(`num1=${num1}`);
                }
}});

//             -------Zero button ---------- 

zeroButton.addEventListener("click", function() {
   if(operator){
       if(num2 === '0'){
           num2 = '0';
       }
       else{
           num2 += '0';
       }
       console.log(`num2=${num2}`);
       resultDisplay.innerText = num2;
   }
   else{
       if(num1 === '0'){
           num1 = '0';
       }
       else{
           num1 += '0';
       }
       console.log(`num1=${num1}`);
       resultDisplay.innerText = num1;
   }
});
//           -------Equals button ----------
equalsButton.addEventListener("click", function() {
   if(operator){
       let result;
       switch(operator){
           case '+':
               result = parseFloat(num1) + parseFloat(num2);
               break;
           case '-':
               result = parseFloat(num1) - parseFloat(num2);
               break;
           case '*':
               result = parseFloat(num1) * parseFloat(num2);
               break;
           case '/':
               result = parseFloat(num1) / parseFloat(num2);
               break;
           case '√':
               result = Math.sqrt(parseFloat(num1));
               break;
       }
       resultDisplay.innerText = result;
       num1 = result.toString();
       num2 = "0";
       operator = "";
   }
});