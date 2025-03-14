"use client"

import Lenis from 'lenis'
import { ReactLenis } from 'lenis/react'
import { useEffect } from 'react'

import Banner from "@/components/Home/Banner"
import Quote from "@/components/Home/Quote"
import Product from "@/components/Home/Product"
import Contact from "@/components/Home/Contact"

export default function Index(){

    useEffect(()=>{
        
        const lenis = new Lenis({
            wheelMultiplier: 0.3,
            touchMultiplier: 0.01,
            touchInertiaMultiplier: 0.01
        })

        function raf(time: DOMHighResTimeStamp) {
            lenis.raf(time)
            requestAnimationFrame(raf)
          }
          
          requestAnimationFrame(raf)

          lenis.start()

        return () => {
            lenis.stop()
        }

    }, [])

    return(

        <ReactLenis root>
            <Banner/>
            <Quote/>
            <Product/>
            <Contact/>
        </ReactLenis>

    )

}