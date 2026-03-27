import React from 'react';
import logoimg from '../../assets/logo.png'
import dollarimg from '../../assets/dollar.png'

const Navbar = ({coin}) => {
    return (
        <div className='container mx-auto'>
            <div className="navbar bg-base-100 shadow-sm py-3">
                <div className="flex-1">
                    <img src={logoimg} alt="" />
                </div>
                <div className="flex-none">
                    <button className="flex gap-5 text-2xl font-bold">
                        {coin} Coins 
                        <img src={dollarimg} className='object-cover' height={'30px'} width={'30px'} alt="" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Navbar;