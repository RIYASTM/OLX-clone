import React, { useState } from 'react';
import './Navbar.css';
import logo from '../../assets/symbol.png';
import search from '../../assets/search1.svg';
import arrow from '../../assets/arrow-down.svg';
import searchwt from '../../assets/search.svg';
import addBtn from '../../assets/addButton.png';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth, logout } from '../Firebase/Firebase';


const Navbar = ({ toggleModal, toggleModalSell }) => {

    const [user] = useAuthState(auth);
    const [showLogout, setShowLogout] = useState(false);

    const handleLogout = () => {
        logout();
        setShowLogout(false)
    }

    return (
        <div>
            {/* <nav className='fixed x-50 w-full overflow-auto p-2 pl-3 pr-3 shadow-md bg-slate-100 border-b-4 border-solid border-b-white'> */}
            <nav className="fixed top-0 left-0 z-50 w-full flex items-center p-2 pl-3 pr-3 shadow-md bg-slate-100 border-b-4 border-solid border-b-white">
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

                {/* <p  className='cursor-pointer' onClick={toggleModal}>Login {' '} </p> */}
                {/* <p
                    className="cursor-pointer"
                    onClick={() => {
                        console.log("Login clicked!");
                        toggleModal();
                    }}
                >
                    Login
                </p>
                <br />
                <p onClick={toggleModalSell}>{' '}Sell</p> */}


                <div className='relative'>
                    {!user ? (
                        <p className='font-bold underline ml-5 cursor-pointer' onClick={toggleModal} style={{ color: '#002f34' }}>Login</p>
                    ) : (
                        <div className="relative">
                            <p
                                className="font-bold ml-5 cursor-pointer"
                                style={{ color: '#002f34' }}
                                onClick={() => setShowLogout(!showLogout)}
                            >
                                {user.displayName?.split(' ')[0]}
                            </p>

                            {showLogout && (
                                <p
                                    className="logout absolute bg-white shadow-md rounded-md p-2 mt-2 cursor-pointer z-50"
                                    onClick={handleLogout}
                                >
                                    Logout
                                </p>
                            )}
                        </div>
                    )}
                </div>

                <img src={addBtn}
                    alt=""
                    onClick={() => {
                        user ? toggleModalSell() : toggleModal();
                    }}
                    className='w-24 mx-1 sm:ml-5 shadow-xl rounded-full cursor-pointer'
                />
            </nav>
            <div className='w-full relative z-0 flex shadow-md p-2 pt-20 pl-10 sm:pl-44 md:pr-44 sub-lists'>
                <ul className='list-none flex items-center justify-between w-full'>
                    <div className='flex flex-shrink-0'>
                        <p className='font-semibold uppercase all-cats'>All Categories</p>
                        <img className='w-4 ml-2' src={arrow} alt="" />
                    </div>

                    <li>Cars</li>
                    <li>MotorCycles</li>
                    <li>Mobile Phones</li>
                    <li>For Sale : Houses & Apartments</li>
                    <li>For Rent : Houses & Apartmetns</li>
                    <li>Scooter</li>
                    <li>Comercial & Other Vehicles</li>
                </ul>
            </div>
        </div>
    );
};

export default Navbar;
