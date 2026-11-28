const Board = [
    ['O', 'X', 'O'],
    ['O', 'X', 'O'],
    ['O', 'X', 'O']
];

const player1 = 'X';
const player2 = 'O';

function setup() {
    createCanvas(400, 400);
}

function draw() {
    background(220);

    const widthPerCell = width / 3;
    const heightPerCell = height / 3;

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            const x = widthPerCell * i;
            const y = heightPerCell * j;
            const game = Board[j][i];

            noFill();
            rect(x, y, widthPerCell, heightPerCell);

            if (game === player1) {
                line(x + 20, y + 20, x + widthPerCell - 20, y + heightPerCell - 20);
                line(x + widthPerCell - 20, y + 20, x + 20, y + heightPerCell - 20);
            } else if (game === player2) {
                ellipse(
                    x + widthPerCell / 2,
                    y + heightPerCell / 2,
                    widthPerCell - 40,
                    heightPerCell - 40
                );
            }
        }
    }

}
export default Board;