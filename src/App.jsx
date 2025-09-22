import "./App.css";
import { Suspense, useState } from "react";
import { ToastContainer } from "react-toastify";
import Navbar from "./components/Navbar/Navbar";
import AvailablePlayers from "./components/AvailablePlayers/AvailablePlayers";
import SelectedPlayers from "./components/SelectedPlayers/SelectedPlayer";

const fetchPlayers = async () => {
  const res = await fetch("/players.json");
  return res.json();
};
const playersPromise = fetchPlayers();
function App() {
  const [toggle, setToggle] = useState(true);
  const [availableBalance, setAvailableBalance] = useState(60000000);
  const [purchasedPlayers, setPurchasedPlayers] = useState([]);

  const handleAddMoreBtn = () => {
    setToggle(!toggle)
  }
  return (
    <>
      <Navbar availableBalance={availableBalance}></Navbar>
      <div className="max-w-[1280px] mx-auto flex items-center justify-between">
        <h2 className="font-bold">
          {toggle ? "Available Players" : `Selected Players(${purchasedPlayers.length}/6)`}
        </h2>
        <div className="font-bold">
          <button
            onClick={() => setToggle(true)}
            className={`btn px-2 py-2 border-r-0 rounded-l-2xl ${
              toggle ? "bg-[#E7FE29]" : ""
            }`}
          >
            Available
          </button>
          <button
            onClick={() => setToggle(false)}
            className={`btn px-2 py-2 border-r-0 rounded-l-2xl ${
              toggle ? "" : "bg-[#E7FE29]"
            }`}
          >
            Selected <span>{purchasedPlayers.length}</span>
          </button>
        </div>
      </div>
      {toggle ? (
        <Suspense
          fallback={
            <span className="loading loading-spinner loading-xl text-center"></span>
          }
        >
          <AvailablePlayers
            playersPromise={playersPromise}
            availableBalance={availableBalance}
            setAvailableBalance={setAvailableBalance}
            purchasedPlayers={purchasedPlayers}
            setPurchasedPlayers={setPurchasedPlayers}
          ></AvailablePlayers>
        </Suspense>
      ) : (
        <SelectedPlayers
          purchasedPlayers={purchasedPlayers}
          setPurchasedPlayers={setPurchasedPlayers}
          availableBalance={availableBalance}
          setAvailableBalance={setAvailableBalance}
          handleAddMoreBtn={handleAddMoreBtn}
        ></SelectedPlayers>
      )}

      <ToastContainer/>
    </>
  );
}

export default App;
