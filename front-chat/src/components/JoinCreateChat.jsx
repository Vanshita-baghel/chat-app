import { useState } from 'react'
import chat from '../assets/chat.png'
import toast from "react-hot-toast";
import {  createRoomApi, joinChatApi } from '../services/RoomService';
import useChatContext from '../context/ChatContext';
import { useNavigate } from "react-router-dom";

const JoinCreateChat=()=>{

    const [details, setDetails]= useState({
        roomId: '',
        userName: '',
    });

    const {roomId, userName, setRoomId, setCurrentUser, setConnected}= useChatContext();
    const navigate= useNavigate();

    function handleFormInputChange(event){
        setDetails(
            {...details, 
                [event.target.name]: event.target.value,
            }
        );
    }

    function validateRoom(){
        if(details.userName==="" || details.roomId===""){
            toast.error("Invalid input !!")
            return false;
        }
        else{
            return true;
        }
    }

    async function joinChat(e){
        e.preventDefault();

        if(validateRoom()){
            
            try{
                const room = await joinChatApi(details.roomId)
                toast.success("joined chat successfully..")

                setCurrentUser(details.userName)
                setRoomId(room.roomId)
                setConnected(true)
                console.log("Navigating to chat");
                navigate("/chat")
            }
            catch(error){
                if(error.status==400){
                    toast.error(error.response.data)
                }
                else{
                    toast.error("failed to join the chat!");
                }
                
                console.log(error);
            }


        }

    }

    async function createRoom(e){
        e.preventDefault()
        if(validateRoom()){
            console.log(details);
            try{
                const response= await createRoomApi(details.roomId)
                console.log(response);
                toast.success("Room created successfully!!");
                //join room
                setCurrentUser(details.userName)
                setRoomId(response.roomId)
                setConnected(true)
                //forward to chat page
                navigate("/chat")
            }
            catch(error){
                console.log(error);
                
                if(error.status==400){
                    toast.error("Room already exists");
                }
                else{
                    console.log("error in creating room");
                }
                
            }
        }
    }

    return(
        <div className="min-h-screen flex items-center justify-center">
            <div className="p-8 dark:border-gray-700 w-full flex flex-col gap-5 max-w-md rounded dark:bg-gray-900 shadow">
                <div>
                    <img src={chat} className='w-16 mx-auto' />
                </div>
                <h1 className="text-2xl font-semibold text-center">
                    Join Room/ Create Room
                </h1>
                <div>

                    <label htmlFor="name" className="block front-medium md-2">Your name</label>
                    <input 
                    onChange={handleFormInputChange}
                    value={details.userName}
                    type="text" id="name" 
                    name='userName'
                    placeholder='Enter the name'
                    className="px-3 w-full dark:bg-gray-600 border rounded-full dark:border-green-400 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                </div>
                {/* room id div */}
                <div>
                    <label htmlFor="roomId" className="block front-medium md-2">Room ID:</label>
                    <input 
                    name='roomId'
                    onChange={handleFormInputChange}
                    value={details.roomId}
                    placeholder='eg:room123'
                    type="text" id="roomId" className="px-3 w-full dark:bg-gray-600 border rounded-full dark:border-green-400 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                </div>
                {/* button */}
                <div className="flex justify-center gap-5 mt-4 ">
                    <button type='button' onClick={joinChat} className="dark:bg-green-400 px-3 py-2 rounded-full hover:dark:bg-blue-800">Join Room</button>
                    <button type='button' onClick={createRoom} className="dark:bg-green-400 px-3 py-2 rounded-full hover:dark:bg-red-800">Create room</button>
                </div>
                
            </div>
        </div>
    )
}

export default JoinCreateChat