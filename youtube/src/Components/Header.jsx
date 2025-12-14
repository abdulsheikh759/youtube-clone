import React  from 'react'
import { GiHamburgerMenu } from "react-icons/gi";
import { IoSearchOutline } from "react-icons/io5";
import { IoIosNotificationsOutline } from "react-icons/io";
import { FiPlus } from "react-icons/fi";
import Avatar from 'react-avatar'
import {useDispatch} from 'react-redux'
import { toggleSliderbar } from '../utils/appSlice';



const Header = () => {
     const dispatch = useDispatch()
     const toggleHandler = () =>{
        // yha per ham use fuction ko call kar rahe jo hamne appSlice mai bnya tha appSlice ke under Reducer ke under
        dispatch(toggleSliderbar())
     }
    return (
        <header className='fixed top-0 left-0 right-0 z-50 max-w-[1350px] mx-auto'>
            <nav className='flex items-center justify-between p-2 px-8 w-full bg-white'>
                <div className='flex items-center'>
                    <div className='hover:bg-gray-100 p-2 rounded-full'>
                        <GiHamburgerMenu onClick={toggleHandler} size={"23px"} className='cursor-pointer ' />
                    </div>
                    <img className='w-30 px-3 cursor-pointer' src=" https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/YouTube_Logo_2017.svg/2560px-YouTube_Logo_2017 .svg.png" alt="youtube logo" />
                </div>
                <div className='flex items-center w-[40%] py-2'>
                    <div className='w-full border border-gray-300 py-2 rounded-l-full'>
                        <input className=' w-full outline-none px-4' type="text" placeholder='Search' />
                    </div>
                    <button className='py-2 border border-gray-300 px-4 rounded-r-full cursor-pointer outline-none'><IoSearchOutline size={"24px"} /></button>

                </div>
                <div className='flex items-center w-[15%] justify-between '>
                    <p className='flex items-center gap-1 bg-gray-100 rounded-full p-2 cursor-pointer'><FiPlus /><span className='font-bold text-lg'>Create</span></p>
                    <IoIosNotificationsOutline size={"28px"} className='cursor-pointer hover:bg-gray-100 rounded-full ' />
                    <Avatar className='cursor-pointer' src='https://www.nicepng.com/png/full/182-1829287_cammy-lin-ux-designer-circle-picture-profile-girl.png' size={35} round="100px" />

                </div>
            </nav>
        </header>
    )
}

export default Header