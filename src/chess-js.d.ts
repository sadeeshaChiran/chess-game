declare module 'chess.js/dist/esm/chess' {
    export class Chess {
      isGameOver(): boolean {
        throw new Error('Method not implemented.');
      }
      constructor(fen?: string);
  
      // Game state
      turn(): 'w' | 'b';
      game_over(): boolean;
      isCheck(): boolean;
      isCheckmate(): boolean;
      isDraw(): boolean;
      isStalemate(): boolean;
      isInsufficientMaterial(): boolean;
      isThreefoldRepetition(): boolean;
  
      // Moves
      moves(options?: { verbose?: boolean; square?: string }): any[];
      move(move: string | any, options?: { sloppy?: boolean }): any;
      undo(): any;
  
      // FEN & PGN
      fen(): string;
      load(fen: string): boolean;
      pgn(): string;
  
      // Board
      get(square: string): { type: string; color: 'w' | 'b' } | null;
      history(options?: { verbose?: boolean }): any[];
    }
  }
  