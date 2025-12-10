import React from 'react'
import { GiHamburgerMenu } from "react-icons/gi";
import { IoSearchOutline } from "react-icons/io5";
import { IoIosNotificationsOutline } from "react-icons/io";
import { FiPlus } from "react-icons/fi";
import Avatar from 'react-avatar'






const Header = () => {
    return (
        <header className=''>
            <nav className='flex items-center justify-between px-8'>
                <div className='flex items-center'>
                    <GiHamburgerMenu size={"25px"} />
                    <img className='w-30 px-3' src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/YouTube_Logo_2017.svg/2560px-YouTube_Logo_2017.svg.png" alt="youtube logo" />
                </div>
                <div className='flex items-center w-[40%] py-2'>
                    <div className='w-full border border-gray-300 py-2 rounded-l-full'>
                        <input className=' w-full outline-none px-4' type="text" placeholder='Search' />
                    </div>
                    <button className='py-2 border border-gray-300 px-4 rounded-r-full cursor-pointer outline-none'><IoSearchOutline  size={"24px"}/></button>

                </div>
                <div className='flex items-center w-[15%] justify-between '>
                    <p className='flex items-center gap-1 bg-gray-100 rounded-full p-2 cursor-pointer'><FiPlus /><span className='font-bold text-lg'>Create</span></p>
                    <IoIosNotificationsOutline size={"28px"} className='cursor-pointer' />
                    <Avatar className='cursor-pointer'  src='https://www.nicepng.com/png/full/182-1829287_cammy-lin-ux-designer-circle-picture-profile-girl.png' size={35} round="100px" />
                    
                </div>
            </nav>
        </header>
    )
}

export default Header