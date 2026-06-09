import { GameFooter, GameHeader, GmaeBody } from "./GameModal";

export const Game = () => {
  return (
    <>
      <GameHeader
        gameTitle="WordDuel"
        gameDescription="Challenge your word skills in multiple game modes"
      />
      <GmaeBody />
      <GameFooter />
    </>
  );
};
