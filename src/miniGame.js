import { useState } from 'react';
import './stylepage.css';
 import {Board} from './tictack.js';
function dummyRepo() {
  const [showBoard, setShowBoard] = useState(false);

  return (
    <header className="minigame-header">
      <button id="CsharpButton" onClick={() => setShowBoard(true)}>
        click me
      </button>
      {showBoard && <Board />}
    </header>
  );
}

localhost:3000

export default dummyRepo;