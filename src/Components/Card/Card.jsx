import { Cone, Flag, UserRound } from 'lucide-react';
import React, { useState } from 'react';
import { toast } from 'react-toastify';

const Card = ({player, setCoin, coin, selecetdPlayer, setSelectedPlayer}) => {
    
    const [isSelected, setIsSelected] = useState(false)
    const selectedPlayerPrice = ()=> {
        let newCoin = coin - player.price;
        if(newCoin >= 0){
            setCoin(coin - player.price)
        }else{
            toast.error("not enough blance")
            return
        }
        toast.success(`${player.name} is selected`)
        setIsSelected(true)

        setSelectedPlayer([...selecetdPlayer, player])

    }
                        
    return (
        <div className="card bg-base-100 shadow-sm">
            <figure>
                <img src={player.image} alt="" />
            </figure>
            <div className="card-body">
                <div className='flex gap-1.5'>
                    <UserRound></UserRound>
                    <h2 className="card-title">{player.name}</h2>
                </div>
                <div className='flex justify-between items-center'>
                    <div className='flex items-center gap-2'>
                        <Flag></Flag>
                        <p>{player.country}</p>
                    </div>
                    <button className='btn'>{player.type}</button>
                </div>
                <div className="divider"></div>
                <div>
                    <h3 className='text-1xl font-bold'>{player.rating}</h3>
                    <div className='flex justify-between'>
                        <h3 className='text-1xl font-bold'>{player.bat_style}</h3>
                        <h3 className='text-1xl'>{player.bowling_style}</h3>
                    </div>
                </div>
                <div className='flex justify-between items-center'>
                    <h2 className='font-bold'>Price: {player.price} $</h2>
                    <button className='btn' onClick={selectedPlayerPrice} 
                        disabled={isSelected ? true : false}> 
                        {isSelected ?  "Selected" : "Choose Player"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Card;