// hooks/usePuzzle.js
import { useState } from "react";

export function usePuzzle(size = 4) {
  const total = size * size;
  
  // Створюємо масив чисел та перемішуємо
  const createShuffledTiles = () => {
    const tiles = Array.from({ length: total - 1 }, (_, i) => i + 1);
    tiles.push(0); // 0 - це порожня клітинка
    
    // Просте перемішування
    for (let i = tiles.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
    }
    
    return tiles;
  };

  const [tiles, setTiles] = useState(createShuffledTiles());

  const moveTile = (index) => {
    const emptyIndex = tiles.indexOf(0);
    const sizeRoot = Math.sqrt(total);

    // Перевірка чи клітинка поруч з порожньою
    const isSameRow = Math.floor(index / sizeRoot) === Math.floor(emptyIndex / sizeRoot);
    const isSameCol = index % sizeRoot === emptyIndex % sizeRoot;
    const isAdjacent = (isSameRow && Math.abs(index - emptyIndex) === 1) ||
                      (isSameCol && Math.abs(index - emptyIndex) === sizeRoot);

    if (!isAdjacent) return;

    const newTiles = [...tiles];
    [newTiles[index], newTiles[emptyIndex]] = [
      newTiles[emptyIndex],
      newTiles[index],
    ];

    setTiles(newTiles);
  };

  return {
    tiles,
    moveTile,
  };
}