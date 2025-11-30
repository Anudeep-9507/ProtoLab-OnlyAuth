import './ChatWindow.css';
import Chat from './Chat.jsx';
import { useContext, useState, useEffect } from 'react';
import { MyContext } from './MyContext.jsx';
import {BounceLoader} from 'react-spinners';
import { ChevronDown, User, CircleArrowUp, Settings, LogOut, Send } from 'lucide-react';
import { PlaceholdersAndVanishInput } from './ui/placeholders-and-vanish-input.jsx';
import DotGrid from './DotGrid';
import { Aurora } from './components/Aurora';
import './components/Aurora.css';
import Loader from './components/Loader.jsx';
import profile from './assets/profile.png';

function ChatWindow(){
    const {
           prompt, setPrompt, 
           reply, setReply,
           currThreadId, setCurrThreadId,
           prevChats, setPrevChats,
           setNewChat,
          } = useContext(MyContext);

    const [loading, setLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false); // by default its false
    
    const getReply = async() =>{
        if(!prompt.trim()) return;
        setLoading(true);
        setNewChat(false);
        
        console.log("message", prompt, "threadId: ", currThreadId);

        const options={
        method: "POST",
        headers:{
        "Content-Type": "application/json",
        },
        body : JSON.stringify({ // to convert the object to json format
            message: prompt,
            threadId: currThreadId
            })
        };
        try{
            const response = await fetch("http://localhost:8080/api/chat", options);
            const res = await response.json();
            console.log(res);
            setReply(res.res);
        }catch(err){
            console.log(err);
        }
        setLoading(false);
    };

    // Append new chat to previous chats 
    useEffect(() =>{
        if(prompt && reply){
            setPrevChats(prevChats =>
                [...prevChats, {
                    role: "user",
                    content: prompt
                },
                {
                    role: "assistant",
                    content: reply
                }]
            );
        }
        setPrompt("");
    }, [reply]);

    const handleProfileClick = () => {
        setIsOpen(!isOpen);
    }

 const placeholderSuggestions = [
  "I’ve got an idea — tell me if it’s good",
  "How do I launch with zero budget?",
  "Break down my idea like a YC mentor",
  "Give me a roadmap to build this startup",
  "Validate my startup idea"
];

    return(
       <div className="chatWindow">
        <div style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0, zIndex: 0, opacity: 0.55, pointerEvents: 'none' }}>
            <DotGrid
                dotSize={1.5}
                gap={15}
                baseColor="#3e4dbbff"
                activeColor="#200397ff"
                proximity={120}
                shockRadius={250}
                shockStrength={5}
                resistance={750}
                returnDuration={1.5}
            />
        </div>
        <div className="navbar-wrapper">
            <div className="navbar">
                <span>ProtoLab</span>

                <div className="userIconDiv" onClick={handleProfileClick}>
                    {/* <span className="userIcon"><User size={14} /></span> */}
                    <span><img src={profile} alt="profile" className="userIcon"/></span>
                </div>
            </div>
        </div>
        {
            isOpen && 
                <div className="dropDown">
                    <div className="dropDownItem"><CircleArrowUp size={16} style={{marginRight: '8px'}} />Upgrade Plan</div>
                    <div className="dropDownItem"><Settings size={16} style={{marginRight: '8px'}} />Settings</div>
                    <div className="dropDownItem"><LogOut size={16} style={{marginRight: '8px'}} />Log Out</div>
                </div>
            
        }

        <div className="chatContent">
            <Chat></Chat>
        </div>
        {/* loader  (rendered inside the input wrapper so it can position relative to the input) */}

        <div className="chatInput">
            <div style={{ 
                position: 'relative', 
                width: '100%',
                maxWidth: '768px',
                margin: '0 auto 12px auto'
            }}>
                <PlaceholdersAndVanishInput
                    value={prompt}
                    onChange={(value) => setPrompt(value)}
                    onSubmit={getReply}
                    placeholders={placeholderSuggestions}
                    disabled={loading}
                />
                <Aurora />
                {/* Loader now placed here so it can be absolutely positioned above the input */}
                <Loader loading={loading} />
            </div>
            <p className='info'>
                GeminiGPT can make mistakes. Check important info. See Cookie preferences
            </p>
        </div>
       </div> 
    );
}

export default ChatWindow;