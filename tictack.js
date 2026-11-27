import "react-scripts" from 'package.json';
import {dummyRepo} from '../dummy-repo/dummyrepofront.js'
 button = onClick ={


  Board = [
    ['O','X','O'],
    ['O','X','O'],
    ['O','X','O']
],

players = {
let player1, = 'X',
let player2 = 'O'
}
function setup () {
    createCanvas(400, 400);
}

function draw( {
    background(220);
    for (let i = 0; i <3; i++){
        for (let j = 0; j = 3 ;j++) {
        
            let x = w * i;
            let y = h *j;
            let game = Board[i][j];
            textSize(32);
            nofill();
            if (game == plaer1) {
                line(x,y,w);
                elif (game == player2) {
                    line(x,y,x+w,x+h);
                    line(x+w,y,x,y+h)
                } 
            }
            text(game, x, y);
        }
    }

})
}