import React, { use, useState } from 'react';
import AvaliablePlayers from '../AvaliablePlayers/AvaliablePlayers';
import { UserRound } from 'lucide';
import SelectedPlayers from '../SelectedPlayers/SelectedPlayers';

const Players = ({playerPromise , setCoin, coin}) => {
    // console.log(playerPromise)
    const playersData = use(playerPromise);

    const [selectedType, setSelectedType] = useState('available')

    const [selecetdPlayer, setSelectedPlayer] = useState([])
    // console.log(selectedType, "selecetd by shahalam")
    // console.log(playersData)
    return (
        <div className='container mx-auto'>
            <div className='flex justify-between items-center'>
                {selectedType === "available" ? <h2 className='text-2xl  font-bold'>Available Players</h2> : <h2 className='text-2xl  font-bold'>Selected Player ({selecetdPlayer.length}/{playersData.length})</h2>}
                <div className='my-[20px]'>
                    <button onClick={()=> setSelectedType("available")} className={`btn ${selectedType === "available" ? "bg-[#E7FE29]" : "" }   rounder-r-none rounded-l-xl`}>Available</button>
                    <button onClick={()=> setSelectedType('selected')} className={`btn ${selectedType === "selected" ? "bg-[#E7FE29]" : "" }  rounder-l-none rounded-r-xl`}>Selected ({selecetdPlayer.length})</button>
                </div>
            </div>




            {selectedType === "available" ? 
            <AvaliablePlayers 
                selecetdPlayer={selecetdPlayer} 
                setSelectedPlayer ={setSelectedPlayer}
                setCoin={setCoin} 
                coin={coin} 
                playersData={playersData}>

            </AvaliablePlayers> : 
            <SelectedPlayers playersData={playersData} selecetdPlayer={selecetdPlayer} setSelectedPlayer={setSelectedPlayer} setCoin={setCoin} coin={coin}></SelectedPlayers>}
        </div>
    );
};

export default Players;