import PageLayout from "../components/layout/PageLayout";
import Button from "../components/ui/Button";

export default function ResultPage({ onRestart }) {
  return (
    <PageLayout title="Результат">
      <p>Вітаємо! Гру завершено.</p>
      <Button onClick={onRestart}>Грати ще раз</Button>
    </PageLayout>
  );
}