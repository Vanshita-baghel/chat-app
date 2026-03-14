import { useEffect, useRef, useState } from "react";
import { MdAttachFile, MdSend }  from "react-icons/md"
import useChatContext from "../context/ChatContext";
import { useNavigate } from "react-router-dom";
import { baseURL } from "../config/AxiosHelper";
import toast from "react-hot-toast";
import SockJS from "sockjs-client"
import { Stomp } from "@stomp/stompjs"
import { getMessages } from "../services/RoomService";
import { timeAgo } from "../config/Helper";



const ChatPage=()=>{

    const {roomId, currentUser, connected, setConnected, setRoomId, setCurrentUser}= useChatContext()

    const navigate= useNavigate()
    useEffect(()=>{
        if(!connected)  navigate('/')
        
    },[connected, roomId, currentUser])

    const [messages, setMessages] = useState([])
    const [input, setInput]= useState("")
    const inputRef= useRef(null)
    const chatBoxRef = useRef(null)
    const [stompClient, setStompClient] = useState(null) 

    useEffect(()=>{
        async function loadMessages(){
            try{
                const messages= await getMessages(roomId)
                setMessages(messages)
            }
            catch(error){

            }
        }
        if (connected && roomId) {
        loadMessages();
    }
        
    },[roomId, connected])

    useEffect(()=>{
        if(chatBoxRef.current){
            chatBoxRef.current.scroll(
                {
                top: chatBoxRef.current.scrollHeight,
                behavior: "smooth",
                }
            );
            
        }
    },[messages])

    // useEffect(
    //     ()=>{
    //     const sock= new SockJS(`${baseURL}/chat`)
    //     const client= Stomp.over(sock)

    //     client.connect({}, ()=>{
    //         setStompClient(client)
    //         toast.success("connected")
    //         client.subscribe(`/topic/room/${roomId}`, (message)=>{
    //             console.log(message);
    //             const newMessage= JSON.parse(message.body);
    //             setMessages((prev)=>[...prev, newMessage]);
                
    //         });
    //     })
    //     if(connected){
    //         connectWebSocket();
    //     }
    // }, [roomId])

    useEffect(() => {
        if (!connected) return;

        const sock = new SockJS(`${baseURL}/chat`);
        const client = Stomp.over(sock);

        client.connect({}, () => {
            setStompClient(client);
            toast.success("Connected");

            client.subscribe(`/topic/room/${roomId}`, (message) => {
                const newMessage = JSON.parse(message.body);
                setMessages((prev) => [...prev, newMessage]);
            });
        });

        return () => {
            client.disconnect();
        };
    }, [roomId, connected]);

    const sendMessage= async()=>{
        if(stompClient && connected && input.trim()){
            const message= {
                sender: currentUser,
                content:input,
                roomId:roomId
            }
            stompClient.send(`/app/sendMessage/${roomId}`, {}, JSON.stringify(message));
            setInput("")
        }
    }

    function handleLogout(){
        if (stompClient) {
        stompClient.disconnect();
        }
        setConnected(false);
        setRoomId('')
        setCurrentUser('')
        navigate('/')

    }

    return(
        <div className="">
            {/* header portion */}
            <header className=" dark:bg-gray-900 h-20 fixed w-full flex justify-around items-center py-5 ">

                {/* room container */}
                <div>
                <h1 className="text-xl font-semibold">
                    Room : <span>{roomId}</span>
                </h1>
                </div>

                {/* username container */}
                <div>
                    <h1 className="text-xl font-semibold">
                    user : <span>{currentUser}</span>
                    </h1>
                </div>

                {/* buttons */}
                <div>
                    <button 
                    onClick={handleLogout}
                    className="dark:bg-red-500 rounded-full px-3 py-2 dark:hover:bg-red-700">
                        Leave Room
                    </button>
                </div>
            </header>


            {/* chat container */}
            <main ref={chatBoxRef} className="py-20 border w-2/3 dark:bg-slate-600 mx-auto h-screen overflow-auto">
                {
                    messages.map(
                        (message, index)=>(
                            <div key={index} className={`flex ${message.sender===currentUser?'justify-end':'justify-start' }`}>
                                <div
                                    className={`my-2 mx-2 p-3 rounded-lg max-w-xs shadow
                                    ${message.sender === currentUser ? "bg-green-500 text-white" : "bg-gray-700 text-white"}
                                    `}
                                    >
                                <div className=" flex flex-row gap-2">
                                    <img className="h-10 w-10 " src={`https://api.dicebear.com/9.x/adventurer/svg?seed=${message.sender}`} alt="" />
                                    <div className=" flex flex-col gap-1">   
                                        <p className="text-sm font-bold">{message.sender}</p>
                                        <p>{message.content}</p>
                                        <p className="text-sm text-gray-600">{timeAgo(message.timeStamp)}</p>

                                    </div>
                                    
                                </div>
                            </div>
                            </div>
                        )
                    )
                }
            </main>

            {/* input message container */}
                <div className=" bottom-2 fixed w-full h-16 ">


                    <div className="h-full pr-5 flex gap-2 items-center justify-between rounded-full dark:bg-gray-900  w-2/3 mx-auto">
                        <input 
                        onKeyDown={(e)=>{
                                if(e.key==="Enter") sendMessage()
                            }}
                        type="text" value={input} onChange={(e)=>{setInput(e.target.value)}} id="textInput" placeholder="Type message here..." className="dark:border-gray-700 focus:outline-none dark:bg-gray-800 rounded-full h-full w-full px-2"/>
                        {/* buttons -> attachment, send */}
                        <div className="flex gap-1">
                        <button className="dark:bg-green-500 px-3 py2 rounded-full h-10 w-10 justify-center align-center">
                            <MdAttachFile  size={20}/>
                        </button>
                        <button onClick={sendMessage} className="dark:bg-green-500 px-3 py2 rounded-full h-10 w-10 justify-center align-center">
                            <MdSend  size={20}/>
                        </button>
                        </div>
                    </div>
                    
                </div>

            
        </div>
    );
}

export default ChatPage