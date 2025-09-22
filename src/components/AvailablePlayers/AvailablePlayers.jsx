import React, { use } from "react";
import PlayerCard from "../PlayersCard/PlayerCard";

function AvailablePlayers({
  playersPromise,
  setAvailableBalance,
  availableBalance,
  purchasedPlayers,
  setPurchasedPlayers,
}) {
  const playersData = use(playersPromise);
  return (
    <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {playersData.map((player) => (
        <PlayerCard
          key={player.player_id}
          player={player}
          availableBalance={availableBalance}
          setAvailableBalance={setAvailableBalance}
          purchasedPlayers={purchasedPlayers}
          setPurchasedPlayers={setPurchasedPlayers}
        ></PlayerCard>
      ))}
    </div>
  );
}

export default AvailablePlayers;
