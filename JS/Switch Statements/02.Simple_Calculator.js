let a = 20;
let b = 56;
let Operator = "+";

switch(Operator)
{
    case "+":
        console.log("Addition = ", a + b);
        break;

    case "-":
        console.log("Substraction = ", a - b);
        break;

    case "*":
        console.log("Multiplication = ", a * b);
        break;

    case "/":
        console.log("Division = ", a / b);
        break;

    default:
         console.log("Invalid Operator");

}