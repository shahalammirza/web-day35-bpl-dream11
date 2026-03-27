import React from 'react';
import { Trash, User } from 'lucide-react';

const SelectedPlayerCard = ({player, handleDeleteSelectedPlayer}) => {
    return (
        <div className='flex items-center justify-between border p-6 rounded-md'>
            <div className='flex items-center gap-4'>
                <img src={player.image} alt="" className='h-[75px] w-auto rounded-md' />
                <div>
                    <h2 className='flex items-center gap-2 text-xl font-semibold'><User></User> {player.name}</h2>
                    <p>{player.type}</p>
                </div>
            </div>
            <button className='btn text-red-600 text-xl' onClick={()=>handleDeleteSelectedPlayer(player)}>
                <Trash></Trash>
            </button>
        </div>
    );
};

export default SelectedPlayerCard;