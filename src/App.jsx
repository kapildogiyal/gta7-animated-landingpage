import React, { useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import "remixicon/fonts/remixicon.css";
export default function App() {
  let [showcontent, setshowcontent] = useState(false);
  useGSAP(() => {
    if(!showcontent){
      return;
    }
    gsap.to(".character",{
      scale:0.7,
      x:"-50%",
      bottom: "-70%" ,
      rotate:0,
      duration:2,
      delay:"-.8",
      ease:"Expo.easeInOut"
    })
    const main = document.querySelector(".main");
    main?.addEventListener("mousemove", function (e) {
      const xmove = (e.clientX / window.innerWidth - 0.5) * 40;
      const Ymove = (e.clientY / window.innerWidth - 0.5) * 40;
      gsap.to(".text", {
        x: `${xmove * 0.4}%`,
      });
      gsap.to(".sky", {
        x: xmove,
      });
      gsap.to(".bg", {
        x: xmove * 1.4,
      });
      gsap.to(".text", {
        y: `${Ymove * 0.4}%`,
      });
      gsap.to(".sky", {
        y: Ymove,
      });
      gsap.to(".bg", {
        y: Ymove * 1.4,
      });
      gsap.to(".character", {
        rotateX: Ymove * 0.1,
        rotateY: xmove * 0.15,
        transformPerspective: 800,
        transformOrigin: "center",
        ease: "power3.out",
        duration: 0.5,
      });
    });
  }, [showcontent]);

  useGSAP(() => {
    const tl = gsap.timeline();
    tl.to(".vi-mask-group", {
      rotate: 10,
      duration: 2,
      ease: "power4.easeinOut",
      transformOrigin: "50% 50%",
    }).to(".vi-mask-group", {
      scale: 10,
      duration: 2,
      delay: -1.8,
      ease: "Expo.easeInOut",
      transformOrigin: "50% 50%",
      opacity: 0,
      onUpdate: function () {
        if (this.progress() >= 0.9) {
          document.querySelector(".svg").remove();
          setshowcontent(true);
          this.kill();
        }
      },
    });
  });

  return (
    <>
      <div className="svg flex justify-center items-center fixed top-0 left-0 bg-[#000] w-full h-screen overflow-hidden z-[11]">
        <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
          <defs>
            <mask id="viMask">
              <rect width="100%" height="100%" fill="black" />
              <g className="vi-mask-group">
                <text
                  x="50%"
                  y="50%"
                  fontSize="250"
                  textAnchor="middle"
                  fill="white"
                  dominantBaseline="middle"
                  fontFamily="Arial Black"
                >
                  VI
                </text>
              </g>
            </mask>
          </defs>
          <image
            href="./bg.png"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid slice"
            mask="url(#viMask)"
          />
        </svg>
      </div>
      {showcontent && (
        <div className="main h-full w-full">
          <div className="h-full w-full bg-black">
            <div className="absolute top-0 left-0 w-full px-16 py-5 z-[10] ">
              <div className="flex gap-5">
                <div className="flex flex-col gap-[5px]">
                  <div className="w-13 h-1.5 bg-white"></div>
                  <div className="w-7 h-1.5 bg-white"></div>
                  <div className="w-4 h-1.5 bg-white"></div>
                </div>
                <p className="text-3xl -mt-2 leading-none text-white ">
                  Rokstar
                </p>
              </div>
            </div>
            <div className="w-full h-screen relative overflow-hidden">
              <img
                className="sky absolute top-0 scale-[1.2] left-0 w-full h-screen object-cover"
                src="./sky.png"
                alt=""
              />
              <img
                className="bg scale-[1.2] absolute top-0 left-0 w-full h-screen object-cover"
                src="./bg.png"
                alt=""
              />
              <div className=" text absolute text-white gap-2 flex top-4 flex-col left-185 -translate-x-1/2">
                <h1 className="grand text-[6rem] leading-none -ml-20 ">grand</h1>
                <h1 className="theft text-[6rem] leading-none  ml-20">theft</h1>
                <h1 className="auto text-[6rem] leading-none -ml-10">auto</h1>
              </div>
              <img
                className="character absolute -bottom-[100%] left-1/2 -translate-x-1/2 scale-[0.4]"
                src="./girlbg.png"
                alt=""
              />
            </div>
            <div className="absolute bottom-0 left-0 text-white w-full px-10 py-11 bg-gradient-to-t from-black to-transparent">
              <div className="flex gap-3 items-center animate-bounce">
                <i className="ri-arrow-down-fill"></i>
                <h3 className="pb-0.5 font-[Helvetica_Now_Display]">
                  Scroll down
                </h3>
              </div>
              <img
                className="absolute top-3/4 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[45px]"
                src="./ps5.png"
                alt=""
              />
            </div>
          </div>
          <div className="w-full h-screen bg-black flex items-center justify-center">
            <div className="contr w-full text-white px-19  h-[80%] flex">
              <div className="lmig w-1/2 relative h-full">
                <img src="./imag.png" alt="" className="absolute scale-[1.02] top-1/2 left-1/2 h-[680px] -translate-x-1/2 -translate-y-1/2  " />
              </div>
              <div className="rg w-[30%]">
                <h1 className="text-7xl">Still Running</h1>
                <h1 className="text-7xl">Not Hunting</h1>
                <p className="mt-10 text-[16px] font-[Helvetica_Now_Display]">Lorem ipsum dolor sit amet consectetur adipisicing elit. Reprehenderit, quam possimus. Perspiciatis, consectetur excepturi.</p>
                <p className="mt-3 text-[16px] font-[Helvetica_Now_Display]">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Lorem ipsum dolor, sit amet consectetur adipisicing elit. Laboriosam, nobis commodi? Lorem ipsum dolor sit, amet consectetur adipisicing. Nesciunt reiciendis nam incidunt voluptas. Officia, provident.</p>
                <button className="bg-yellow-500 px-7 py-7 text-2xl mt-7 text-black">Download Now</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
