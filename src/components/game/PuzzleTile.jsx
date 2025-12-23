export default function PuzzleTile({ value, onClick }) {
  return (
    <div
      className={`tile ${value === 0 ? "empty" : ""}`}
      onClick={value !== 0 ? onClick : undefined}
    >
      {value !== 0 ? value : ""}
    </div>
  );
}