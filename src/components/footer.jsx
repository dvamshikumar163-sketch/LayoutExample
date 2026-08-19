import React from "react"
import {Link} from "react-router-dom"
function Footer(){
    return(
    <footer className="justify-center items-center text-center bg-green-600 ">
        <div>
            <p className="text-black  text-xl font-semibold">College Lab Videos</p>
            <p className="text-black text-sm mt-1">Watch - Learn - Undersatnd</p>
            <p><Link to="https://github.com/account" className="text-black-500 hover:text-yellow-500 cursor-pointer ">GitHub</Link></p>
            <p><Link className="text-black-500 hover:text-yellow-500 cursor-pointer "to="https://www.linkedin.com/in/vamshi-kumar-dandu-41a344361?utm_source=share_via&utm_content=profile&utm_medium=member_android">LinkdedIn</Link></p>
            <h1 className="text-black  text-xl font-semibold  ">
                THANKYOU FOR VISITING 
            </h1>
            
        </div>
    </footer>
    )

}
export default Footer;