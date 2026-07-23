'use client'

import Image from "next/image"
import FeaturesCard from "@/components/ui/features-card";


// Only the images actually rendered — trimmed from 12 to 8 (2 per column)
const showcaseImages = [
  "/display/1.jpeg",
  "/display/2.jpeg",
  "/display/4.jpeg",
  "/display/5.jpeg",
  "/display/7.jpeg",
  "/display/8.jpeg",
  "/display/10.jpeg",
  "/display/11.jpeg",
];

const WebsiteDesign = () => {
  
    return (   
    <div className="text-white py-24 px-4">
      <div className="py-24">
      <FeaturesCard />
      </div>


      <div className="p-4 mx-auto relative z-10 w-full py-16 md:pt-20 px-2">
       <div className="text-4xl  md:text-7xl text-center bg-clip-text text-transparent bg-gradient-to-b from-black via-[#ffb92d] to-[#ffe6b3] bg-opacity-50">
               Working with Brands, Firms & Agencies across Real Estate, Construction, Architecture & Design
      </div>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 py-10 px-4">
           {showcaseImages.map((src, i) => (
                      <div key={src} className="relative aspect-square rounded-lg overflow-hidden">
                                 <Image
                                            fill
                                            priority={i < 4}
                                            sizes="(max-width: 768px) 45vw, 300px"
                                            className="object-cover"
                                            src={src}
                                            alt={`Custos Stator project showcase ${i + 1}`}
                                 />
                      </div>
           ))}
      </div>
   </div> );
}
 
export default WebsiteDesign;