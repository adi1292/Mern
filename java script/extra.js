const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("", function(input) {
  let n = parseInt(input);

  if (n % 6 === 0) {
    console.log("Divisible");
  } else {
    console.log("Not divisible");
  }

  rl.close();
});