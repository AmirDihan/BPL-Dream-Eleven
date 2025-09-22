import React, { useState } from "react";
import userImg from "../../assets/user1.png";
import countyImg from "../../assets/report1.png";
import { toast } from "react-toastify";

function PlayerCard({
  player,
  setAvailableBalance,
  availableBalance,
  purchasedPlayers,
  setPurchasedPlayers,
}) {
  const [isSelected, setIsSelected] = useState(false);
  function handleSelected() {
    if (purchasedPlayers.length === 6) {
      toast("You can't buy more than 6 players!");
      return;
    }
    const playerPrice = parseInt(
      player.player_price.split("$").join("").split(",").join("")
    );
    if (availableBalance < playerPrice) {
      toast("You don't have enough coins!");
      return;
    }
    setIsSelected(true);
    setPurchasedPlayers([...purchasedPlayers, player]);
    setAvailableBalance(availableBalance - playerPrice);
    toast("Player purchased Successfully!");
  }

  return (
    <div className="card bg-base-100 shadow-sm p-4">
      <figure>
        <img
          className="w-full h-[500px] object-cover"
          src={player.player_img}
          alt="players picture"
        />
      </figure>
      <div className="mt-4">
        <div className="flex gap-2 items-center">
          <img src={userImg} alt="" />
          <h2 className="card-title">{player.player_name}</h2>
        </div>
        <div className="flex items-center justify-between pb-4 border-b-2 border-gray-200">
          <div className="flex gap-2">
            <img src={countyImg} alt="" />
            <p>{player.player_country}</p>
          </div>
          <button className="btn">{player.player_role}</button>
        </div>
        <div>
          <h2 className="font-bold">Rating: {player.player_rating}</h2>
        </div>
        <div className="flex justify-between mt-4">
          <h3>{player.batting_style}</h3>
          <p>{player.bowling_style}</p>
        </div>
        <div className="card-actions flex items-center justify-between mt-4">
          <h3>
            <span className="font-bold">Price: </span>{" "}
            <span>{player.player_price}</span>
          </h3>
          <button
            onClick={() => {
              handleSelected();
            }}
            disabled={isSelected}
            className="btn"
          >
            {isSelected ? "Selected" : "Choose Player"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default PlayerCard;
