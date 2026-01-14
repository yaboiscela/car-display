import React, { useState, useRef, Suspense } from 'react'
import {Element , scroller } from 'react-scroll'
import VideoDiv from './components/VideoDiv'
import SideNav from './components/SideNav'
import Garage from './components/Garage'

import carData from './carCollection'

function App() {

  const scrollTo = (section) => {
    console.log(`Scrolling to ${section}`);
    scroller.scrollTo(section, {
      duration:0,
      delay: 0,
      smooth: 'easeInOutQuart',
      containerId: 'scroll-container',
      isDynamic: true,
      offset: 0,
    })
  }

  const [selectedCarID, setSelectedCarID] = useState(1);

  const carElements = carData.map((car) => {
      return {...car}
    });

    const selectedCar = {
      ...carElements.find(car => car.id === selectedCarID)
    }

  console.log(selectedCar.modelSrc);

  return (
    <div id='scroll-container' className='font-bebas-neue snap-y snap-mandatory scroll-my-20 h-screen overflow-y-scroll scroll-smooth'>
      <SideNav setSelectedCarID={setSelectedCarID} selectedCarID={selectedCarID} scrollTo={scrollTo}/>
      <Element className='snap-start h-screen' name="defaultSection">
        <VideoDiv
          scrollTo={scrollTo}
          name={selectedCar.name}
          manufacturer={selectedCar.manufacturer} 
          description={selectedCar.description} 
          videoSrc={selectedCar.videoSrc} 
          carFont={selectedCar.carFont} 
          manufacturerFont={selectedCar.manufacturerFont}
        />
      </Element>
      <Element className='snap-start h-screen' name="nextSection">
        <Suspense fallback={
          <div className="h-screen flex items-center justify-center">
              <p className="text-gray-500 text-lg">
                Loading 3D Garage...
              </p>
            </div>
        }/>
          <Garage key={selectedCar.id} modelSrc={selectedCar.modelSrc} selectedCar={selectedCar}/>
      </Element>
    </div>
  )
}

export default App
