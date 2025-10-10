import Navbar from './Component/navbar/Navbar'
import { useState } from 'react'
import './App.css'
import PurbleBlur from './Component/purpleblur/PurbleBlur'
import Hero from './Component/hero/Hero'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import leftsideblur from './assets/Ellipse24.png'
import Hero2 from './Component/hero2/Hero2'
import TrustedBy from './Component/trusted/TrustedBy'
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Location from './Component/locations/Location'
import Service from './Component/service/Service'
import Promo from './Component/Promo/Promo'
import Footer from './Component/footer/Footer'

function App() {

   useGSAP(()=>{
      gsap.registerPlugin(MotionPathPlugin);
      gsap.registerPlugin(ScrollTrigger);

      const tl = gsap.timeline({ defaults: { ease: 'power1.out' } });
      tl.from(".left-container",{
        x:400,
        duration:1,
        delay:1
        },0)
      tl.from(".nav-bar",{
        y:-200,
        duration:1
          },0)
      tl.from(".right-container", {
          scale:0,
          opacity: 0,
          duration:0.8,
          stagger: {
             amount: 1,
             grid: [2, 2],
             from: 'start',
          },
          },);
      tl.to(".plane", {
          opacity:1,
          rotate:110,
          duration:4,
          delay:0,
          ease: "power1.inOut",
          motionPath: {
              path: [
              { x: -100, y: -200},
              { x: 100, y: -400}
              ],
              curviness: 1.5,
              autoRotate: false
          }
          },"-=2");  

      })

  return (
    <div className='relative overflow-hidden' >
      <div className='fixed top-0 w-full  z-9999 '>
        <Navbar></Navbar>
      </div>
      <div className='absolute top-0 -z-999'>
          <PurbleBlur></PurbleBlur>
      </div>
      <Hero></Hero>
      <img src={leftsideblur} alt="" className='absolute right-0 top-0 z-[99]' />
      <TrustedBy></TrustedBy>
      <Promo></Promo>
      <Hero2></Hero2>
      <Service></Service>
      <Location></Location>
      <Footer></Footer>
    
      
      
      
  



      
      

    </div>
  )
}

export default App
