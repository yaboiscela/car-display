import React from "react"

export default function VideoDiv({name, manufacturer, description, videoSrc, carFont, manufacturerFont}) {

    
    return (
        <div className="bg-black h-screen w-full flex items-center">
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
            </div>
        </div>
    )
}