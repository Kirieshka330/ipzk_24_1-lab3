// hooks/usePage.js
import { useState } from "react";

export function usePage() {
  const [page, setPage] = useState("start");

  return {
    page,
    goToStart: () => setPage("start"),
    goToGame: () => setPage("game"),
    goToResult: () => setPage("result"),
  };
}