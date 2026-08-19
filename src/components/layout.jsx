import React from "react"
import Sidebar from "./sidebar"
import Footer from "./footer"
import Header from "./header"
import {Outlet} from "react-router-dom"


function Layout(){
    return(
        <>
        <Header />
        <div className="flex h-screen overflow-hidden">
            <Sidebar/>
            <main className="relative  overflow-y-auto flex flex-1 min-w-0 items-center justify-center ">
                <Outlet />
            </main>

        </div>
        <Footer />
        </>
    )
}
export default Layout;