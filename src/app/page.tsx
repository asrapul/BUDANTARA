'use client';

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import mapImage from '../app/map.jpg'

function Page() {
  const [zoomed, setZoomed] = useState(false);
  const router = useRouter();

  const handleZoomToggle = () => {
    setZoomed(true);
    
    // Navigate to Sulawesi page after zoom animation completes
    setTimeout(() => {
      router.push('/sulawesi');
    }, 1500);
  };

  return (
    <>
    <div className="relative w-full h-screen">
      <Image 
        src={mapImage} 
        alt="Hero Image" 
        fill
        priority
        className={`object-cover transition-transform duration-1500 ${zoomed ? 'scale-[3]' : 'scale-100'}`}
        style={{ transformOrigin: '54% 63%' }}
      />
      
      {/* Button positioned exactly as in the image - center of Sulawesi */}
      <div className="absolute z-10" style={{ top: '63%', left: '54%', transform: 'translate(-50%, -50%)' }}>
        <button 
          onClick={handleZoomToggle}
          className="bg-white hover:bg-gray-100 border-2 text-black border-black font-bold text-sm py-1 px-2 rounded-md shadow-lg transition-all flex items-center justify-center"
          style={{ minWidth: '60px', minHeight: '24px' }}
        >
          Sulawesi Selatan
        </button>
      </div>
    </div>
    </>
  )
}

export default Page