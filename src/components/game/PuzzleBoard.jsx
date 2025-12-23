import "./../../styles/puzzle.css";
import PuzzleTile from "./PuzzleTile";

export default function PuzzleBoard({ tiles, onMove }) {
  return (
    <div className="board">
      {tiles.map((tile, index) => (
        <PuzzleTile
          key={index}
          value={tile}
          onClick={() => onMove(index)}
        />
      ))}
    </div>
  );
}