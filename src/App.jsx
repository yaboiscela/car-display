import React, { useState } from 'react'
import VideoDiv from './components/VideoDiv'
import SideNav from './components/SideNav'

import carData from './carCollection'

function App() {
  const [selectedCarID, setSelectedCarID] = useState(1);

  const carElements = carData.map((car) => {
      return {...car}
    });

    const selectedCar = {
      ...carElements.find(car => car.id === selectedCarID)
    }

  console.log(selectedCar);

  return (
    <div className='font-bebas-neue'>
      <SideNav setSelectedCarID={setSelectedCarID} selectedCarID={selectedCarID}/>
      <VideoDiv 
        name={selectedCar.name}
        manufacturer={selectedCar.manufacturer} 
        description={selectedCar.description} 
        videoSrc={selectedCar.videoSrc} 
        carFont={selectedCar.carFont} 
        manufacturerFont={selectedCar.manufacturerFont}
      />
    </div>
  )
}

export default App
