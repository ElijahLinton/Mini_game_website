import { useState } from 'react';
import './stylepage.css';
 import {Board} from './tictack.js';
function dummyRepo() {
  const [showBoard, setShowBoard] = useState(false);

  return (
    <>
      <button id="CsharpButton" onClick={() => setShowBoard(true)}>
        click me
      </button>
      {showBoard && <Board />}
    </>
  );
}



export default dummyRepo;