const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
})

function mainMenu() {
    console.log("factorial Application");

console.log("1. say hello");
console.log("2. compute factorial");
console.log("3. exit");

rl.question("enter your choice (1-3): ", choice => {
    
    if(choice === "1") {
        console.log("hello there");
    rl.close(); 

} else if (choice === "2") {
    console.log("factorial");

    rl.question("enter a number for factorial: ", (numster) => { 
        let num = parseInt(numster);
        
        if (isNaN(num) || num < 0) { 
            console.log("please enter a non-negative integer");
        } else {
            let fact = 1;
            for (let i = 1; i <= num; i++) { 
                fact *= i;
            }
            console.log("the factorial of " + num + " is " + fact); 
        }

        rl.close(); 
    });

} else if (choice === "3") {
    console.log("exiting progam... goodbye");
    rl.close(); 

} else {
    console.log("invalid choice. Please try again");
    rl.close();     
}

});

}

console.log("factorial Application");

console.log("1. say hello");
console.log("2. compute factorial");
console.log("3. exit");

rl.question("enter your choice (1-3)", choice => {
    
if(choice === "1") {
    console.log("hello there");
    rl.close(); 

} else if (choice === "2") {
    console.log("factorial");

    rl.question("enter a number for factorial: ", (numster) => { 
        let num = parseInt(numster);
        
        if (isNaN(num) || num < 0) { 
            console.log("please enter a non-negative integer");
        } else {
            let fact = 1;
            for (let i = 1; i <= num; i++) { 
                fact *= i;
            }
            console.log("the factorial of " + num + " is " + fact); 
        }

        rl.close(); 
    });

} else if (choice === "3") {
    console.log("exiting progam... goodbye");
    rl.close();         

} else {
    console.log("invalid choice. Please try again");
    rl.close();     
}

});

