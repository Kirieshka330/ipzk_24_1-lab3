import { useState } from "react";
import { usePuzzle } from "./usePuzzle";

export function useGame() {
  const { tiles, moveTile } = usePuzzle();
  const [moves, setMoves] = useState(0);

  const handleMove = (index) => {
    moveTile(index);
    setMoves((prev) => prev + 1);
  };

  return {
    tiles,
    moves,
    handleMove,
  };
}