import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { API_KEY } from '../../constant/youtube'
import Avatar from 'react-avatar'
import { GrLike } from "react-icons/gr";
import { TbShare3 } from "react-icons/tb";
import { FiDownload } from "react-icons/fi";
import { GrDislike } from "react-icons/gr";
import { BsThreeDotsVertical } from "react-icons/bs";
import { IoSendOutline } from "react-icons/io5";
import LiveChats from '../LiveChats'
import { useDispatch } from 'react-redux'
import { setMessage } from '../../utils/chatSlice'






const WatchVideo = () => {
  const [input, setInput] = useState('')
  const [signleVideo, setSignleVideo] = useState('')
  const [searchParaem] = useSearchParams()
  const videoId = searchParaem.get('v')
  const disptach = useDispatch()
  // console.log(videoId);

  useEffect(() => {
    const getSignleVideoFetch = async () => {
      try {
        const res = await axios.get(`https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=${videoId}&key=${API_KEY}`)


        const data = res?.data?.items[0]
        setSignleVideo(data)
        console.log(data);


      } catch (error) {
        console.log(error);

      }
    }
    getSignleVideoFetch()
  }, [])

  const sendMessage = () => {
    disptach(
      setMessage({
        name: "Khalid",
        message: input,
      }))
      setInput("")
  }


  return (
    <div className='py-8 px-3 flex gap-2'>
      <div className=' w-[70%] px-2 '>
        <iframe
          className='rounded-md'
          width="670"
          height="335"
          src={`https://www.youtube.com/embed/${videoId}?&autoplay=1`} title="YouTube video player"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen>

        </iframe>
        <h2 className='font-bold mt-2 text-lg w-4/6 ml-2'>{signleVideo?.snippet?.title}</h2>
        <div className='flex justify-between items-center'>
          <div className='flex items-center gap-2 mt-4  w-3/4'>
            <div className='flex'>
              <Avatar className='cursor-pointer' src='https://www.nicepng.com/png/full/182-1829287_cammy-lin-ux-designer-circle-picture-profile-girl.png' size={35} round="100px" />
              <h2 className='font-bold'>{signleVideo?.snippet?.channelTitle}</h2>
            </div>

            <button className='px-3 py-1 font-medium bg-black text-white rounded-full cursor-pointer'>Subscribe</button>
            <div className='flex items-center gap-3 ml-9 w-96'>
              <div className='flex items-center bg-gray-300 p-2 rounded-full gap-3 cursor-pointer px-4'>
                <GrLike size={'22px'} />
                <span>{signleVideo?.statistics?.likeCount}</span>
                <GrDislike size={'22px'} />
              </div>
              <div className='bg-gray-300 p-2 rounded-full cursor-pointer flex gap-0.5'>
                <TbShare3 size={'24px'} />
                <span>Share</span>
              </div>
              <div className='bg-gray-300 cursor-pointer p-2 rounded-full flex gap-0.5'>
                <FiDownload size={'24px'} />
                <span>Download</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div className='border-2 border-gray-500 w-72 p-2'>
        <div className='flex items-center justify-between   '>
          <h2>Top Chat</h2>
          <BsThreeDotsVertical />

        </div>
        <div className='overflow-y-auto h-[28rem]'>
          <LiveChats />
        </div>
        <div className='flex items-center justify-between border-t p-2 '>
          <div className='flex items-center w-72'>
            <div>
              <Avatar className='cursor-pointer' src='https://www.nicepng.com/png/full/182-1829287_cammy-lin-ux-designer-circle-picture-profile-girl.png' size={35} round="100px" />
            </div>
            <input value={input} onChange={(e) => setInput(e.target.value)} className='border-b border-gray-500 outline-none' type="text" placeholder='Send message' />
            <div className='bg-gray-300 cursor-pointer p-2 rounded-full ml-3'>
              <IoSendOutline size={'20px'} onClick={sendMessage} />

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WatchVideo