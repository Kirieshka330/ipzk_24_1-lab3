// pages/GamePage.jsx
import PageLayout from "../components/layout/PageLayout";
import PuzzleBoard from "../components/game/PuzzleBoard";
import GameInfo from "../components/game/GameInfo";
import Modal from "../components/ui/Modal";
import Button from "../components/ui/Button";
import { useGame } from "../hooks/useGame";

export default function GamePage({ onFinish }) {
  const { tiles, moves, handleMove } = useGame();
  const finished = false; // Потім додати логіку перевірки завершення

  return (
    <PageLayout title="Гра">
      <GameInfo moves={moves} />
      <PuzzleBoard tiles={tiles} onMove={handleMove} />
      
      {finished && (
        <Modal>
          <h2>Гру завершено 🎉</h2>
          <p>Кількість ходів: {moves}</p>
          <Button onClick={onFinish}>
            Перейти до результатів
          </Button>
        </Modal>
      )}
      
      <div style={{ marginTop: "20px" }}>
        <Button onClick={onFinish}>
          Завершити гру (тимчасово)
        </Button>
      </div>
    </PageLayout>
  );
}