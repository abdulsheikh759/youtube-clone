import React, { useEffect } from 'react'
import ChatsMessage from './ChatsMessage'
import { useDispatch, useSelector } from 'react-redux'
import { setMessage } from '../utils/chatSlice'
import { generateRandomMessage, generateRandomName } from '../utils/Helper'

const LiveChats = () => {

    const message = useSelector((store) => store.chat.message)
    const dispatch = useDispatch()



    useEffect(() => {
      const timer =  setInterval(() => {
            dispatch(
                setMessage({
                    name: generateRandomName(),
                    message:generateRandomMessage(15),
                }));
        }, 3000)
        return(()=>{
            clearInterval(timer)
        })
    }, [])

    return (
        <div className='px-3 py-1'>
            <div>
                {message.map((item, id) => {
                    return (
                        <ChatsMessage key={id} item={item} />
                    )
                })}
            </div>
        </div>
    )
}

export default LiveChats