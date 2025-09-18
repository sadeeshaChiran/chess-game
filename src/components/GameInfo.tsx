import { FC, Fragment } from 'react';
import React from 'react';


interface GameInfoProps {
  status: string;
  moveHistory: any[];
  capturedPieces: { w: string[], b: string[] };
  onNewGame: () => void;
  onUndoMove: () => void;
  canUndo: boolean;
  gameStarted: boolean;
  currentPlayer: 'w' | 'b';
}

const GameInfo: FC<GameInfoProps> = ({ 
  status, 
  moveHistory, 
  capturedPieces, 
  onNewGame, 
  onUndoMove, 
  canUndo,
  gameStarted,
  currentPlayer
}) => {
  // Group moves in pairs (white and black)
  

  return (
    <div className={`game-info ${gameStarted ? 'game-active' : 'game-inactive'}`}>
      <div className="game-status">
        <h3>Game Status</h3>
        <p className={`status-message ${gameStarted ? 'active' : 'inactive'}`}>{status}</p>
        
        {gameStarted && (
          <div className="turn-indicator">
            <div className={`player-turn ${currentPlayer === 'w' ? 'active' : ''}`}>
              <div className="player-color white"></div>
              <span>White</span>
            </div>
            <div className={`player-turn ${currentPlayer === 'b' ? 'active' : ''}`}>
              <div className="player-color black"></div>
              <span>Black</span>
            </div>
          </div>
        )}
        
        <div className="game-controls">
          <button 
            className="new-game-btn" 
            onClick={onNewGame}
          >
            {gameStarted ? 'Reset Game' : 'New Game'}
          </button>
          
        </div>
      </div>
      
      
      
     
    </div>
  );
};

export default GameInfo;
