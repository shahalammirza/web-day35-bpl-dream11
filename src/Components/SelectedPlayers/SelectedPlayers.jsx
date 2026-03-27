
import React from 'react';
import SelectedPlayerCard from '../SelectedPlayerCard/SelectedPlayerCard';

const SelectedPlayers = ({selecetdPlayer, setSelectedPlayer, setCoin, coin}) => {
    // console.log(selecetdPlayer)
    // console.log(playersData)
    const handleDeleteSelectedPlayer = (player)=>{
        console.log(selecetdPlayer, "selected Player")
        const filterSelectedPlayer = selecetdPlayer.filter((deletePlayer) => deletePlayer.name != player.name)
        setSelectedPlayer(filterSelectedPlayer)
        setCoin(coin + player.price)
    }
    return (
        <div>
            <div className='space-y-2'>
                {
                    selecetdPlayer.length === 0 ? 
                        <div className='h-[400px] flex flex-col justify-center items-center'>
                            <h2 className='text-2xl font-semibold'>No player selected yet</h2><br />
                            <p>Go to available tab and select player</p>
                        </div>
                     : selecetdPlayer.map((player, ind) => {
                        return(
                            <SelectedPlayerCard player={player} handleDeleteSelectedPlayer={handleDeleteSelectedPlayer} key={ind}></SelectedPlayerCard>
                        ) 
                        
                    })
                }
            </div>
        </div>
    );
};

export default SelectedPlayers;