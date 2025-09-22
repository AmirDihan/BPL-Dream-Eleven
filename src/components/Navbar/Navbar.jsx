import React from "react";
import navImg from "../../assets/logo.png";
import dollarImg from "../../assets/dollar1.png";

function Navbar({ availableBalance }) {
  return (
    <div className="navbar max-w-[1270px] mx-auto">
      <div className="flex-1">
        <a className="">
          <img src={navImg} alt="" />
        </a>
      </div>
      <div className="flex gap-2">
        <span>{availableBalance}</span>
        <span>Coin </span>
        <img src={dollarImg} alt="" />
      </div>
    </div>
  );
}

export default Navbar;
