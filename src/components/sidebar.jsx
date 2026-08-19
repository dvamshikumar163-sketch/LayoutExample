import React from "react"
import {useState} from "react"
import {Link,NavLink,useNavigate} from "react-router-dom"
import {Home,GraduationCap,BookOpen,ChevronDown,FlaskConical,PlayCircle} from "lucide-react"


function Sidebar(){
    
    const navigate = useNavigate();

    return(
        <div className=" border border-gray-700 ">
            <aside className="min-h-screen  w-60 text-white bg-black border border-gray-600 p-4 ">
                <NavLink to="/"  className={(isActive) => `block py-4
                 ${isActive ? "text-yellow-500":
                    "text-violet-500"} flex bg-violet-500 active:scale-95 active:shadow-sm shadow-md border-black-900
                    rounded-lg items-center text-center`}>
                <Home size={18} className="items-center"/><span className="text-center">Home</span>
                </NavLink>
                <div>
                    <div className="flex items-center gap-2 m-2">
                        <GraduationCap size={18}/>
                        <h1 className="text-white-500 active:scale-95 active:shadow-sm font-bold shadow-md">Branch</h1>
                    </div>
                    <div>
                        <button type="button" className="w-40 m-2 px-4 py-4 border-white-500 
                        font-bold rounded-lg active:scale-95 active:shadow-sm shadow-md bg-blue-500"
                        onClick={() => navigate("/labs/CSE")}>CSE</button>
                    </div>
                    <div>
                        <button type="button" className="w-40 m-2 px-4 py-4 border-white-500 
                        font-bold rounded-lg active:scale-95 active:shadow-sm shadow-md bg-blue-500"
                        onClick={() => navigate("/labs/ECE") }>ECE</button>
                    </div>
                    <div>
                        <button type="button" className="w-40 m-2 px-4 py-4 border-white-500 
                        font-bold rounded-lg active:scale-95 active:shadow-sm shadow-md bg-blue-500"
                        onClick={() => navigate("/labs/EEE")}>EEE</button>
                        
                    </div>
                    <div>
                        <button type="button" className="w-40 m-2 px-4 py-4 border-white-500 
                        font-bold rounded-lg active:scale-95 active:shadow-sm shadow-md bg-blue-500"
                        onClick={() => navigate("/labs/MECH") }>MECH</button>
                    </div>
                    <div>
                        <button type="button" className="w-40 m-2 px-4 py-4 border-white-500 
                        font-bold rounded-lg active:scale-95 active:shadow-sm shadow-md bg-blue-500"
                        onClick={() => navigate("/labs/CIVIL")}>CIVIL</button>
                    </div>
                </div>
            </aside>

        </div>
    )

}
export default Sidebar;