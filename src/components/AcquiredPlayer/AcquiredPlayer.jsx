import React from "react";
import binImg from "../../assets/bin.png";
import {toast} from "react-toastify";
function AcquiredPlayer({
  player,
  purchasedPlayers,
  setPurchasedPlayers,
  availableBalance,
  setAvailableBalance,
}) {
  const handleDeleted = () => {
    const playerPrice = parseInt(
      player.player_price.split("$").join("").split(",").join(""))
    setAvailableBalance(availableBalance+playerPrice)
    // console.log(purchasedPlayers)
    let arr = [...purchasedPlayers]
    // console.log(arr)
    arr = arr.filter(obj => obj.player_id !== player.player_id)
    setPurchasedPlayers([...arr])
    toast("Player removed successfully!");
  };
//   console.log(player)
  return (
    <div className="flex justify-between items-center p-3 mb-2 shadow-md">
      <div className="flex items-center gap-4">
        <img
          className="w-[80px] h-[80px] object-fill rounded-2xl"
          src={player.player_img}
          alt="player's image"
        />
        <div className="">
          <h3 className="font-bold">{player.player_name}</h3>
          <p>{player.player_role}</p>
        </div>
      </div>
      <button
        className="p-4"
        onClick={() => {
          handleDeleted();
        }}
      >
        <img
          className="w-[20px] h-[20px] object-fill"
          src={binImg}
          alt="delete player"
        />
      </button>
    </div>
  );
}

export default AcquiredPlayer;
