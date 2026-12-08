import React from 'react';
import './Navbar.css';
import logo from '../../assets/symbol.png';
import search from '../../assets/search1.svg';
import arrow from '../../assets/arrow-down.svg';
import searchwt from '../../assets/search.svg';


const Navbar = ({ toggleModal, toggleModalSell }) => {

    return (
        <div>
            <nav className='fixed x-50 w-full overflow-auto p-2 pl-3 pr-3 shadow-md bg-slate-100 border-b-4 border-solid border-b-white'>
                <img
                    src={logo}
                    alt="Logo"
                    className='w-12' />
                <div className='relative location-search ml-5'>
                    <img
                        src={search}
                        alt="Search"
                        className='absolute top-4 left-2 w-5' />
                    <input
                        className='w-[50px] sm:w-[150px] md:w-[250px] lg:w-[270px] p-3 pl-8 pr-8 border-solid border-2 rounded-2xl placeholder:text-ellipsis focus:outline-none focus:border-teal-300'
                        placeholder='Search city, area, or locality...'
                        type="text" />
                    <img
                        src={arrow}
                        alt="Arrow Down"
                        className='absolute top-4 right-3 w-5 cursor-pointer' />
                </div>

                <div className='ml-5 mr-2 relative w-full main-search'>
                    <input
                        type="text"
                        placeholder='Find Cars, Mobile Phones, and More...'
                        className='w-full p-3 border-black border-solid border-2 rounded-2xl placeholder:text-ellipsis focus:outline-none focus:border-teal-300' />
                    <div
                        style={{ backgroundColor: '#002f34' }}
                        className='flex justify-center items-center absolute top-0 right-0 h-full rounded-2xl w-12'
                    >
                        <img
                            src={searchwt}
                            alt="Search Icon"
                            className='w-5 filter invert'
                        />
                    </div>
                </div>
                <div className='mx-1 sm:ml-5 sm:mr-5 relative lang border-black border-solid border-2 rounded-2xl px-6 py-3'>
                    <p className='font-bold mr-3'>English</p>
                    <img src={arrow} alt="" className='w-4 cursor-pointer' />
                </div>

                <p onClick={toggleModal}>Login {' '} </p>
                <br />
                <p onClick={toggleModalSell}>{' '}Sell</p>
            </nav>
        </div>
    );
};

export default Navbar;
