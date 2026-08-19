import React from "react"
import {FlaskConical} from "lucide-react"

function Home () {
    return (
        <div className="min-h-screen flex  width-full h-full items-center justify-center ">
            <div className="relative">
                <FlaskConical size={400} strokeWidth={1.5} className=" text-gray-200" />
                <div className="absolute inset-0 flex items-center justify-center">
                   <span className="text-2xl font-bold text-black">LABS</span>
                </div>
            </div>
        
        </div>
       
    )
}
export default Home;
