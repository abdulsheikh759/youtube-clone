import React from 'react'
import Avatar from 'react-avatar'


const ChatsMessage = ({item}) => {
    return (
        <div className='flex items-center'>
            <div>
                <Avatar className='cursor-pointer' src='https://www.nicepng.com/png/full/182-1829287_cammy-lin-ux-designer-circle-picture-profile-girl.png' size={25} round="100px" />

            </div>
            <div className='flex items-center'>
                <h2 className='ml-2 font-bold text-sm'>{item.name}</h2>
                <p className='ml-2 py-2 text-sm'>{item.message}</p>
            </div>
        </div>
    )
}

export default ChatsMessage