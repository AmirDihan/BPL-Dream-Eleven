import React from "react";
import AcquiredPlayer from "../AcquiredPlayer/AcquiredPlayer";

function SelectedPlayer({
  purchasedPlayers,
  setPurchasedPlayers,
  availableBalance,
  setAvailableBalance,
  handleAddMoreBtn
}) {
  return (
    <div className="max-w-[1280px] mx-auto">
      <div>
        {purchasedPlayers.map((player) => (
          <AcquiredPlayer
            key={player.player_id}
            player={player}
            purchasedPlayers={purchasedPlayers}
            setPurchasedPlayers={setPurchasedPlayers}
            availableBalance={availableBalance}
            setAvailableBalance={setAvailableBalance}
          ></AcquiredPlayer>
        ))}
      </div>
      <button onClick={() => handleAddMoreBtn()} className="btn rounded-xl bg-[#E7FE29]">Add More Players</button>
    </div>
  );
}

export default SelectedPlayer;
