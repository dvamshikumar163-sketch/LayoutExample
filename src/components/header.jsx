import react from "react"
import collegelogo from "../assets/collegelogo.jpeg"
import {Link} from "react-router-dom"

function Header () {
    return(
        <header className="flex items-center px-4 py-4 bg-gray-200 border border-gray-600
        justify-between w=15 shadow-md ">
            <div>
                <img className="w-10 h-full object-contain rounded-lg object-contain" src={collegelogo} alt="logo"></img>
                <h1 className="text-green-500 font-bold text-center">Labs Portal</h1>
            </div>
            <div className="text-center">
                <p className="text-black-900 gap text-3xl font-bold items-center justify-center text-center py-4 px-4">College Lab Videos</p>

            </div>

        </header>
    )
    }

export default Header;