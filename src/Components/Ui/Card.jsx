import React, { useState } from 'react';
import { FaFlag, FaUser } from 'react-icons/fa';
import { toast } from 'react-toastify';

const Card = ({ player, setCoin, coin, selectedPlayers, setSelectedPlayers }) => {
  const [isSelected, setIsSelected] = useState(false);

  const handleSelectPlayer = () => {
      let newCoin = coin - player.price;
      if (newCoin >= 0) {
        setCoin(coin - player.price);
      } else {
        toast.error('You do not have enough coins to purchase this player');
        return;
    }
    
    toast.success(`${player.playerName} has been selected!`)
    setIsSelected(true);
    setSelectedPlayers([...selectedPlayers, player]);
  
  };
  return (
    <div className="card bg-base-100  shadow-sm">
      <figure>
        <img className="h-90" src={player.image} alt="Shoes" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">
          <FaUser /> {player.playerName}
        </h2>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <FaFlag />
            <h2>{player.playerCountry}</h2>
          </div>
          <button className="btn btn-ghost">{player.playerType}</button>
        </div>
        <div className="divider"></div>
        <p className="text-xl font-bold">RATTING: {player.rating}</p>
        <div className="flex justify-between items-center">
          <h2 className="font-semibold">{player.battingStyle}</h2>
          <h2 className="font-semibold">{player.bowlingStyle}</h2>
        </div>
        <div className="card-actions justify-between items-center">
          <h2 className="font-bold">Price: {player.price}</h2>
          <button
            onClick={handleSelectPlayer}
            disabled={isSelected ? true : false}
            className="btn "
          >
            {isSelected === true ? 'SELECTED' : 'CHOSE PLAYER'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;