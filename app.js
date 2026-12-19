
let y = Math.floor(Math.random() * 10) + 1;
console.log(y);

let guess = 0;

function btnSubmitGuessOnAction() {

    let userGuess = document.getElementById("txtGuess").value;

    if (userGuess == y) {

        Swal.fire({
            title: "Congratulations!",
            width: 600,
            padding: "3em",
            color: "#716add",
            background: "#fff url('https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3cTVudG8xenVwZTJ3MW53dXd4MHF4ZjFueGhhcGZhaHh1cXFqajV2YiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/l3q2Z6S6n38zjPswo/giphy.gif')",
            backdrop: `
                rgba(0,0,123,0.4)
                url("/images/nyan-cat.gif")
                left top
                no-repeat
            `
        });

    } else if (userGuess > y) {

        guess++;
        alert("Your guess is too high! Try again.");

    } else {

        guess++;
        alert("Your guess is too low! Try again.");

    }

}


 //let var


//const 

 //let custoemr = ["Saman","Kumara","Kavindu"]
 //console.log(custoemr);
// console.log(typeof custoemr);



// custoemr = "Navindu"

// custoemr.push("Kumara")

// console.log(custoemr);
 //console.log(typeof custoemr);

 // const customer = ["nimal","kamal","saman"]
// console.log(customer);
// customer.push("kavindu");
// console.log(customer);
