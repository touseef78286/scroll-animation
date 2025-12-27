"use client";

import { ContainerScroll } from "@/components/aceternity/container-scroll-animation";

export default function Home() {
  return (
    <div className="w-full bg-black">
      <div className="h-screen flex items-center justify-center">
        <div className="text-white text-center">
          <p className="text-lg">Scroll down to see animation by ~Orewa_Zenith</p>
        </div>
      </div>
      
      <ContainerScroll
        titleComponent={
          <>
            <h1 className="text-4xl font-semibold text-white">
              Unlock the power of <br />
              <span className="text-4xl md:text-[6rem] font-bold mt-1 leading-none">
                Scroll Animations
              </span>
            </h1>
          </>
        }
      >
        <div className="flex flex-col items-center justify-center h-full">
          <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg p-8 text-white">
            <h2 className="text-2xl font-bold mb-4">Your Content Here</h2>
            <p className="text-lg">
              This is an example of the scroll animation container. 
              Scroll down to see the 3D rotation and scaling effects!
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="bg-white/20 rounded p-4">Orewa</div>
              <div className="bg-white/20 rounded p-4">Zenith</div>
              <div className="bg-white/20 rounded p-4">Touseef</div>
              <div className="bg-white/20 rounded p-4">Panjtan</div>
            </div>
          </div>
        </div>
      </ContainerScroll>
      
      <div className="h-screen flex items-center justify-center">
        <div className="text-white text-center">
          <p className="text-lg">End of scroll area</p>
        </div>
      </div>
    </div>
  );
}

