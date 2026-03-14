import { Routes, Route } from "react-router-dom";
import App from "../App";
import ChatPage from "../components/ChatPage";

const AppRoutes=()=>{
    return(
        <Routes>
            <Route path='/' element= {<App/>} />
            <Route path='/chat' element={<ChatPage/>} />
            <Route path="*" element={<h1>404 NOT FOUND</h1>}/>
        </Routes>
    );
}

export default AppRoutes;