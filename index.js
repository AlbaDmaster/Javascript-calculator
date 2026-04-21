const history=[];//history array to store the history of commands

function addToHistory(num1,operator,num2,result){
    history.push({num1,operator,num2,result});//add the command to the history array
}
//additionfuncition
function add(num1, num2) {
  const result = num1 + num2;
  addToHistory(num1, "+", num2, result);
  return result;
}
//subtraction function
function subtract(num1,num2){
    const result=num1-num2;
    addToHistory(num1, "-", num2, result);
    return result;
}
//multiplication function
function multiply(num1, num2) {
  const result = num1 * num2;
  addToHistory(num1, "*", num2, result);
  return result;
}
//division function
function divide(num1, num2) {
  if (num2 === 0) {
    console.log("Error: Cannot divide by zero");
    return null;
  }

  const result = num1 / num2;
  addToHistory(num1, "/", num2, result);
  return result;
}

//display history

function showHistory() {
  if (history.length === 0) {
    console.log("No calculations stored.");
    return;
  }

  history.forEach((calc, index) => {
    console.log(
      `${index + 1}: ${calc.num1} ${calc.operator} ${calc.num2} = ${calc.result}`
    );
  });
}