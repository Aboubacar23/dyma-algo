const tableau = new Array(100).fill().map((x, i) => i +1);
const numberToGuess = Math.floor(Math.random() * 100);

let numberOfTries = 0;
console.log('Nombre à cherché est : ', numberToGuess);


function simpleSearch(tableau, numberToGuess)
{
    for(let i =0; i < tableau.length; i++)
    {
        numberOfTries++;
        if (tableau[i] === numberToGuess) {
            return i;
        }
    }
}


const result = simpleSearch(tableau, numberToGuess)
console.log('Result : ', result);
console.log('Result : ', tableau[result]);
console.log('NumberOfTries : ', numberOfTries);