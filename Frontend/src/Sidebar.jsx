import './Sidebar.css';
import { MyContext } from './MyContext';
import { useContext, useEffect } from 'react';
import {v1 as uuidv1} from 'uuid';
import { SquarePen, Trash2 } from 'lucide-react';
import linkedinIcon from './assets/linkedin.png';
import gitHubIcon from './assets/gitHub.png';

// Read LinkedIn URL from environment (Vite) or fall back to sensible default
const LINKEDIN_URL = 'https://www.linkedin.com/in/anudeep-sai-raj';
const GITHUB_URL = 'https://github.com/Anudeep-9507';

function Sidebar(){
    const {allThreads, setAllThreads, currThreadId, setNewChat, setPrompt, setReply, setCurrThreadId, setPrevChats} = useContext(MyContext);
    const getAllThreads = async()=>{
        try{
            const response= await fetch("http://localhost:8080/api/thread");
            const res= await response.json();
            if (res.threads) {
                const filteredData= res.threads.map(thread => ({threadId: thread.threadId, title: thread.title}));
                setAllThreads(filteredData);
                // console.log(filteredData);
            }
        }catch(err){
            console.log(err);
        }
    }

    useEffect(()=>{
        getAllThreads();
    }, [currThreadId]);

    const createNewChat =()=>{
        setNewChat(true);
        setPrompt("");
        setReply(null);
        setCurrThreadId(uuidv1());
        setPrevChats([]);
    }

    const changeThread = async(newThreadId) => {
        setCurrThreadId(newThreadId);
        try{
            const response= await fetch(`http://localhost:8080/api/thread/${newThreadId}`);
            const res= await response.json();
            console.log(res); 
            setPrevChats(res);
            setNewChat(false);
            setReply(null); // we dont need typing effect for previous chats
        }catch(err){
            console.log(err);
        }
    }

    const deleteThread = async(threadId) => {
        try{
            const response = await fetch(`http://localhost:8080/api/thread/${threadId}`, {method: "DELETE"});
            const res = await response.json();
            console.log(res);
            // re-render all threads again
            setAllThreads((prev) => prev.filter((thread) => thread.threadId !== threadId));
            
            if(threadId==currThreadId){
                createNewChat();
            }
        }catch(err){
            console.log(err);
        }
    }

    return(
       <section className="sidebar">
        {/* new chat button */}
        <button onClick={createNewChat}>
            <img src="src/assets/blacklogo.png" alt="logo" className='logo'></img>
            <span><SquarePen size={16} /></span>
        </button>
        {/* history */}
        <ul className='history'>
            {
                allThreads?.map((thread, idx) =>(
                    <li key={idx} 
                        onClick={() => changeThread(thread.threadId)}
                        className={thread.threadId === currThreadId ? "highlighted" : ""}
                    >
                        <span className="threadTitle">{thread.title}</span>
                        <Trash2 className="deleteIcon"
                           size={16}
                           onClick={(e)=> {e.stopPropagation(); //to stop event bubbling
                           deleteThread(thread.threadId);
                        }}
                        />
                    </li>
                ))
            }
        </ul>
        {/* sign in */}
                <div className='sign'>
                        <p>
                            {/* <i className="fa-solid fa-turn-up"></i> */}
                           -  Anudeep
                            <a href={LINKEDIN_URL} target="_blank" style={{marginLeft: '8px'}}>
                                <img src={linkedinIcon} alt="LinkedIn" className="linkedin" />
                            </a>
                             <a href={GITHUB_URL} target="_blank" style={{marginLeft: '8px'}}>
                                <img src={gitHubIcon} alt="Github" className="github" />
                            </a>
                            
                        </p>
                </div>

       </section>
    );
}

export default Sidebar;