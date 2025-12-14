import React, { useState } from 'react'
import { GoHomeFill } from "react-icons/go";
import { SiYoutubeshorts } from "react-icons/si";
import { MdSubscriptions } from "react-icons/md";
import { useSelector } from 'react-redux';

const SideBarItemsTop = [
    {
        title: "Home",
        icon: <GoHomeFill size={"22px"} />,
    },
    {
        title: "Short",
        icon: <SiYoutubeshorts size={"22px"} />,
    },
    {
        title: "Subscription",
        icon: <MdSubscriptions size={"22px"} />,
    },
    {
        title: "Subscription",
        icon: <MdSubscriptions size={"22px"} />,
    },
    {
        title: "Subscription",
        icon: <MdSubscriptions size={"22px"} />,
    },
    {
        title: "Subscription",
        icon: <MdSubscriptions size={"22px"} />,
    },
    {
        title: "Subscription",
        icon: <MdSubscriptions size={"22px"} />,
    },
    {
        title: "Subscription",
        icon: <MdSubscriptions size={"22px"} />,
    },
    {
        title: "Subscription",
        icon: <MdSubscriptions size={"22px"} />,
    },
    {
        title: "Subscription",
        icon: <MdSubscriptions size={"22px"} />,
    },
    {
        title: "Subscription",
        icon: <MdSubscriptions size={"22px"} />,
    },
    {
        title: "Subscription",
        icon: <MdSubscriptions size={"22px"} />,
    },
    {
        title: "Subscription",
        icon: <MdSubscriptions size={"22px"} />,
    },
    {
        title: "Subscription",
        icon: <MdSubscriptions size={"22px"} />,
    },
    {
        title: "Subscription",
        icon: <MdSubscriptions size={"22px"} />,
    },
]
    
   
 

const SideBar = () => {
    const [selected, setSelected] = useState(0)
    // ham value ku lai aate hai isme jo open mai di thi ye value appSlice ke under initialSate hoti hai usme date hai
    const open = useSelector((store)=>store.app.open)
    return (
         <div className={`mt-2 px-4 py-1 h-screen overflow-y-scroll overflow-x-hidden scrollbar-hide scrollbar-show    ${open ? 'w-72' : ''}`}>
            {SideBarItemsTop.map((item, id) => {
                return (
                    <div onClick={() => setSelected(id)} key={id}
                        className={`${open ? `flex items-center  rounded-lg cursor-pointer  px-3  h-10 my-2
                         ${selected === id ? "bg-gray-300 " : "bg-transparent"}
                           hover:bg-gray-100 transition` : "py-1" }`}
                    >
                        <p className='cursor-pointer my-3'>{item.icon}</p>
                        <span className={`px-4 font-bold cursor-pointer ${open ? "" : "hidden"}`}>{item.title}</span>
                    </div>
                )
            })}

        </div>
    )
}

export default SideBar