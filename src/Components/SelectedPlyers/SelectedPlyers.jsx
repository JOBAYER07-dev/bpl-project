import React from 'react';
import { FaUser } from 'react-icons/fa';
import { MdDelete } from 'react-icons/md';

const SelectedPlyers = ({ selectedPlyers, setSelectedPlayers, coin, setCoin }) => {
  const deleteSelectedCard = player => {
    const updated = selectedPlyers.filter(p => p.id !== player.id);
    setSelectedPlayers(updated);
    setCoin(coin + player.price);
  };

  return (
    <div className="container mx-auto mt-10">
      {selectedPlyers.length === 0 ?
        <div className='h-[400px] flex items-center justify-center flex-col gap-3'>
          <h2 className='font-semibold text-xl text-gray-500'>No players selected</h2>
          <p className='font-semibold'>Please select some players to view them here.</p>
        </div>
      
      : selectedPlyers.map((player, index) => (
        <div
          key={index}
          className="flex justify-between items-center gap-6 p-5 rounded-2xl border mb-5"
        >
          <div className="flex items-center gap-8">
            <img
              className="w-auto h-[75px] rounded-lg"
              src={player.image}
              alt={player.playerName}
            />
            <div>
              <h2 className="flex items-center gap-2 font-bold text-xl">
                <FaUser /> {player.playerName}
              </h2>
              <p className="font-semibold">{player.playerType}</p>
            </div>
          </div>
          <button
            onClick={() => deleteSelectedCard(player)}
            className="btn btn-primary"
          >
            <MdDelete />
          </button>
        </div>
      ))}
    </div>
  );
};

export default SelectedPlyers;