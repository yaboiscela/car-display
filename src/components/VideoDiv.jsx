import React from "react"
import { FaChevronDown } from "react-icons/fa";

export default function VideoDiv({name, manufacturer, description, videoSrc, carFont, manufacturerFont, scrollTo}) {

    
    return (
        <section className="bg-black h-screen w-full flex items-center">
            <div className="relative h-178 w-full">
                <div className="w-full h-12.5 absolute bg-linear-to-b from-black to-purple-600/0"/>
                <div className="w-150 right-0 h-full absolute bg-linear-to-l from-black to-purple-600/0"/>
                <video
                    className="h-full w-full object-cover"
                    src={videoSrc}
                    autoPlay
                    loop
                    muted
                />
                <div className="absolute flex-col max-w-sm h-[475px] border-2 border-b-gray-500 shadow-lg/40 border-r-gray-500 rounded-2xl overflow-clip border-white backdrop-blur-lg right-20 top-1/2 -translate-y-1/2 py-5 px-3 bg-white/10">
                    <h1 className={`text-[50px] ${carFont} text-white text-center`}>{name}</h1>
                    <h2 className={`text-[30px] ${manufacturerFont} text-white text-center`}>{manufacturer}</h2>
                    <p className="text-[20px]/[30px] text-justify tracking-wide pt-2.5 text-white">{description}</p>
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 bottom-4 group">
                    <h1 className="text-xl tracking-wide translate-y-14 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-in-out">Click here to check specs</h1>
                    <button onClick={() => scrollTo("nextSection")} className="bg-white h-14 w-14 opacity-50 group-hover:opacity-100 transition-opacity duration-300 rounded-full"><FaChevronDown className="text-4xl text-gray-800 text-center translate-y-0.5 w-full"/></button>
                </div>
            </div>
        </section>
    )
}