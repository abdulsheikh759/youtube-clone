import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { API_KEY, YOUTUBE_VIDEO_API } from '../../constant/youtube'
import VideoCart from './VideoCart'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'


const VideosPart = () => {
  const [video, setVideo]= useState([])

  const fetchYoutubeVideo = async()=>{
    try {
      const res = await axios.get(YOUTUBE_VIDEO_API)
    
      const data = res?.data?.items
      setVideo(data)
      console.log(data);
       
      
      
    } catch (error) {
      console.log(error);
      
    }   
  }

  useEffect(()=>{
     fetchYoutubeVideo()
  },[])

  const open = useSelector((store)=>store.app.open)
  
  
  return (
   <div className=''>
     <div className={`${open ? "grid grid-cols-3 gap-3" : "grid grid-cols-4 gap-4"}`}>
       {video.map((item,id)=>
       <Link key={id} to={`/watch?v=${item.id}`}
       ><VideoCart  item={item}/>
       </Link>)
       }
    </div>
   </div>
  )
}

export default VideosPart