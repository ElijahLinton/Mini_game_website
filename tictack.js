onClick ={


let Board = [
    ['O','X','O'],
    ['O','X','O'],
    ['O','X','O'],
];

let player1 = 'X';
let player2 = 'O';

function setup () {
    createCanvas(400, 400);
}

function draw( {
    background(220);
    for (let i = 0; i <3; i++){
        for (let j = 0; j = 3 ;j++) {
        
            let x = w * i;
            let y = h *i;
            let game = Board[i][j];
            textSize(32);
            text(game, x, y);
        }
    }

})
}
