import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Avatar from 'react-avatar'
import { API_KEY } from '../../constant/youtube'


const VideoCart = ({ item }) => {
    const [yLogo,setYLogo] = useState('')

    const getYoutubeChannelName = async () =>{
       try {
         const res = await axios.get(`https://youtube.googleapis.com/youtube/v3/channels?part=snippet%2CcontentDetails%2Cstatistics&id=${item.snippet.channelId}&key=${API_KEY}`)

         setYLogo(res.data.items[0].snippet.thumbnails.medium.url)
        //  console.log(res.data.items[0].snippet.thumbnails.medium.url);
         
    
       } catch (error) {
        console.log(error);
        
       }
    }
    useEffect(() => {
        getYoutubeChannelName();
    }, []);

return (
    <div className='mt-8 cursor-pointer'>
        <img className='rounded-xl cursor-pointer' src={item.snippet.thumbnails.medium.url} alt="youtube thumbnail" />
        <div>
            <div className='flex  mt-2'>
                <Avatar className='cursor-pointer' src={yLogo} size={35} round="100px" />
                <div className='ml-2 w-64'>
                    <h2 className='font-bold'>{item.snippet.title}</h2>
                    <p className='text-sm text-gray-500'>{item.snippet.channelTitle}</p>
                </div>
            </div>
        </div>
    </div>
)
}


export default VideoCart