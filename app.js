
let y = Math.floor(Math.random() * 10) + 1;
console.log(y);

let guess = 0;

function btnSubmitGuessOnAction() {

    let userGuess = Number(document.getElementById("txtGuess").value);

    if (userGuess === y) {

        Swal.fire({
            title: "Correct!",
            text: "You guessed the correct number!",
            width: 600,
            padding: "3em",
            color: "#716add",
            background: "#fff url('https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExMDk3OHcwZXV2aWdzOHd0Mmg4Y3J5Nno0am94d3pnNDFlYmhqNnBxbiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/1dMNqVx9Kb12EBjFrc/giphy.gif')"
        });

    } else if (userGuess > y) {

        guess++;
        alert("Your guess is too high! Try again.");

    } else {

        guess++;
        alert("Your guess is too low! Try again.");

    }

}
