import { useGameState } from "@/hooks/useGameState";
import { TopBar } from "@/components/game/TopBar";
import { DifficultyTabs } from "@/components/game/DifficultyTabs";
import { BoardSVG } from "@/components/game/BoardSVG";
import { HUDChips } from "@/components/game/HUDChips";
import { ActionBar } from "@/components/game/ActionBar";
import { TutorialOverlay } from "@/components/game/TutorialOverlay";
import { ResultOverlay } from "@/components/game/ResultOverlay";
import { LeaderboardSheet } from "@/components/game/LeaderboardSheet";
import { HelpSheet } from "@/components/game/HelpSheet";
import { AnimatePresence } from "framer-motion";

const Index = () => {
  const game = useGameState();

  return (
    <div className="flex flex-col min-h-[100dvh] max-h-[100dvh] bg-background overflow-hidden select-none">
      <TopBar onHelp={game.showHelp} />

      <DifficultyTabs
        current={game.difficulty}
        statuses={game.statuses}
        onChange={game.changeDifficulty}
      />

      <BoardSVG
        cells={game.cells}
        selection={game.selection}
        sacrificeMode={game.uiState.mode === "sacrifice_select"}
        onCellTap={game.handleCellTap}
        gridSize={game.gridSize}
        shakeBoard={game.shakeBoard}
        spawnCells={game.spawnCells}
      />

      <HUDChips
        moves={game.moves}
        marblesLeft={game.marblesLeft}
        sacrificeAvailable={game.sacrificeAvailable}
        sacrificeUsed={game.sacrificeUsed}
        spawnIn={game.spawnIn}
        elapsedMs={game.elapsedMs}
      />

      <ActionBar
        uiState={game.uiState}
        sacrificeAvailable={game.sacrificeAvailable}
        onSacrifice={game.enterSacrifice}
        onCancelSacrifice={game.cancelSacrifice}
        onLeaderboard={game.showLeaderboard}
        onSubmit={game.submitScore}
      />

      {/* Overlays */}
      <AnimatePresence>
        {game.uiState.mode === "tutorial" && (
          <TutorialOverlay
            step={game.uiState.step}
            onNext={game.nextTutorialStep}
            onSkip={game.skipTutorial}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {game.uiState.mode === "finished" && (
          <ResultOverlay
            moves={game.moves}
            marblesLeft={game.marblesLeft}
            sacrificeUsed={game.sacrificeUsed}
            won={game.won}
            score={game.score}
            elapsedMs={game.elapsedMs}
            onSubmit={game.submitScore}
            onClose={game.closeOverlay}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {game.uiState.mode === "leaderboard" && (
          <LeaderboardSheet onClose={game.closeOverlay} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {game.uiState.mode === "help" && (
          <HelpSheet onClose={game.closeOverlay} />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Index;
