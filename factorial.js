const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
})

console.log("factorial Application");

console.log("1. say hello");
console.log("2. compute factorial");
console.log("3. exit");

rl.question("enter your choice (1-3)", choice => {
    
if(choice === "1") {
    console.log("hello there");
    rl.close(); // added to exit after handling option 1

} else if (choice === "2") {
    console.log("factorial");

    rl.question("enter a number for factorial: ", (numster) => { // FIXED: moved callback inside question()
        let num = parseInt(numster);
        
        if (isNaN(num) || num < 0) { // FIXED: corrected if condition syntax
            console.log("please enter a non-negative integer");
        } else {
            let fact = 1;
            for (let i = 1; i <= num; i++) { // FIXED: logic error (was multiplying by 1)
                fact *= i;
            }
            console.log("the factorial of " + num + " is " + fact); // FIXED: typo ("od" → "of")
        }

        rl.close(); // added to close readline after processing factorial
    });

} else if (choice === "3") {
    console.log("exit");
    rl.close(); // added to exit

} else {
    console.log("invalid choice. Please try again");
    rl.close(); // added to close on invalid input
}

});
