import React from 'react';
import Card from '../Ui/Card';


const AvailablePlayers = ({ players, setCoin, coin, selectedPlayers, setSelectedPlayers }) => {
  return (
    <div className='grid grid-cols-1 md:grid-cols-3 mt-10 p-5 gap-10'>
      {players.map(player => {

        return <Card
          key={player.id}
          player={player}
          setCoin={setCoin}
          coin={coin}
          selectedPlayers={selectedPlayers}
          setSelectedPlayers={setSelectedPlayers}
        ></Card>;
      })}
    </div>
  );
};

export default AvailablePlayers;