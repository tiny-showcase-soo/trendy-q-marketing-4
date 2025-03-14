"use client"

import '@/components/Home/style.css'

import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useRef } from "react"

gsap.registerPlugin(ScrollTrigger)

export default function Quote(){

    const QuoteParent = useRef<HTMLDivElement | null>(null)

    useGSAP(()=>{

        gsap.to(QuoteParent.current, {

            y: `${window.innerHeight * 2}px`,

            scrollTrigger: {
                trigger: QuoteParent.current,
                scrub: true,
                pin: true,
                pinSpacing: false,
                start: `bottom top`,
                end: `top+=${window.innerHeight * 3} bottom`,
                toggleActions: 'play none none reverse',
                onLeave: ()=>{
                    gsap.set(QuoteParent.current, {
                        display: 'none'
                    })
                },
                onEnterBack: ()=>{
                    gsap.set(QuoteParent.current, {
                        display: 'flex'
                    })
                }
            }
        })

    })

    return(

        <div className="Quote" ref={QuoteParent}>
            <div>
                <p>Begin Your Healthcare Journey Here</p>
                <p>Driven by Our Dedication to Empower Your Daily Life</p>
                <p>We Provide One-Of-A-Kind Products for You</p>
                <p>Letting You Experience Your Day at the Highest of Quality</p>
            </div>
        </div>

    )

}
