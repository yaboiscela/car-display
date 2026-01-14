import React from 'react'

export default function SideNav({setSelectedCarID, selectedCarID, scrollTo}) {

    function handleClick(id){
        setSelectedCarID(id)
        scrollTo("defaultSection")
    }

    return (
        <div className="group fixed top-0 h-screen w-20 hover:w-120 z-10">
            {/* Glow trigger - disappears when nav shows */}
            <div className="absolute z-10 h-full w-20 left-0 bg-gradient-to-r from-gray-500/80 to-white/0 group-hover:w-60 group-hover:opacity-70 transition-all ease-in-out duration-300">
                <h1 className="text-[40px] w-200 text-center tracking-[25px] text-white -rotate-90 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 group-hover:opacity-0 transition-opacity duration-300">
                My Dream Cars
                </h1>
            </div>
            
            {/* Nav slides in on group hover */}
            <div className="bg-gray-500/40 absolute z-10 h-full text-white -translate-x-full group-hover:translate-x-0 transition-transform duration-300">
                <h2 className="text-[50px] px-[20px] py-[30px] mb-4">My Dream Car Collection</h2>
                <ul className="*:mb-2 *:text-[30px] *:px-[40px] *:py-[10px] *:cursor-pointer *:transition-all *:duration-200">
                    <li className={`${selectedCarID === 1 ? "bg-white/30 border-l-8" : "hover:bg-white/20"}`} onClick={() => handleClick(1)}>RX-7 FD3S</li>
                    <li className={`${selectedCarID === 2 ? "bg-white/30 border-l-8" : "hover:bg-white/20"}`} onClick={() => handleClick(2)}>Mazda 3</li>
                    <li className={`${selectedCarID === 3 ? "bg-white/30 border-l-8" : "hover:bg-white/20"}`} onClick={() => handleClick(3)}>Camaro ZL1</li>
                    <li className={`${selectedCarID === 4 ? "bg-white/30 border-l-8" : "hover:bg-white/20"}`} onClick={() => handleClick(4)}>AE86 Trueno Sprinter</li>
                </ul>
            </div>
        </div>
    )
}