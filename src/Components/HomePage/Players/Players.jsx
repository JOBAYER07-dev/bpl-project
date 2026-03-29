import React, { use, useState } from 'react';
import AvailablePlayers from '../../AvailablePlayers/AvailablePlayers';
import SelectedPlyers from '../../SelectedPlyers/SelectedPlyers';

const Players = ({ playerPromises, setCoin, coin }) => {
  const players = use(playerPromises);
  console.log(players);
  const [selectedTab, setSelectedTab] = useState('available');

  const [selectedPlayers, setSelectedPlayers] = useState([]);

  return (
    <div className="container mx-auto mt-10">
      <div className="flex justify-between">
        {selectedTab === 'available' ? (
          <h2 className="font-semibold">AVAILABLE PLAYER</h2>
        ) : (
          <h2 className="font-semibold">SELECTED PLAYER ({selectedPlayers.length}/{players.length})</h2>
        )}
        <div>
          <button
            onClick={() => setSelectedTab('available')}
            className={`btn mr-3 ${selectedTab === 'available' ? 'btn-primary' : ''}`}
          >
            AVAILABLE
          </button>
          <button
            onClick={() => setSelectedTab('selected')}
            className={`btn ${selectedTab === 'selected' ? 'btn-primary' : ''}`}
          >
            SELECTED ({selectedPlayers.length})
          </button>
        </div>
      </div>
      {selectedTab === 'available' ? (
        <AvailablePlayers
          players={players}
          setCoin={setCoin}
          coin={coin}
          selectedPlayers={selectedPlayers}
          setSelectedPlayers={setSelectedPlayers}
        ></AvailablePlayers>
      ) : (
          <SelectedPlyers selectedPlyers={selectedPlayers}
            setSelectedPlayers={setSelectedPlayers}
            coin={coin}
            setCoin={setCoin}
          ></SelectedPlyers>
      )}
    </div>
  );
};

export default Players;