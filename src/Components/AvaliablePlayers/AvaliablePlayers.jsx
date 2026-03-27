
import React from 'react';
import Card from '../Card/Card';

const AvaliablePlayers = ({playersData , setCoin, coin, selecetdPlayer, setSelectedPlayer}) => {
    console.log(playersData, "players")
    return (
        <div className='container mx-auto'>
            

            <div className='grid grid-cols-3 gap-4'>
                {
                    playersData.map((player, index) => <Card key={index}
                    player={player} 
                    setCoin={setCoin} 
                    coin={coin}
                    selecetdPlayer={selecetdPlayer}
                    setSelectedPlayer={setSelectedPlayer}
                    >
                        
                    </Card> )
                }
            </div>

            
        </div>
    );
};

export default AvaliablePlayers;