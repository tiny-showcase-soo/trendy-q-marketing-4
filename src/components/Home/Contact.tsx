"use client"

import './style.css'

import Image from "next/image"
import { useRouter } from "next/navigation"
import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Whatsapp from '../../../image/Whatsapp.png'
import Facebook from '../../../image/Facebook.png'
import Email from '../../../image/email.png'

gsap.registerPlugin(ScrollTrigger)

export default function Contact(){

    const router = useRouter()
    const ContactParent = useRef<HTMLDivElement|null>(null)

    useGSAP(()=>{

        if(ContactParent.current){

            gsap.to(ContactParent.current, {
                scrollTrigger: {
                    trigger: ContactParent.current,
                    scrub: true,
                    pin: true,
                    pinSpacing: true,
                    start: `top top`,
                    end: `bottom top`,
                    toggleActions: 'play none none reverse'
                }
            })

            gsap.to(ContactParent.current, {
                duration: 0.25,
                x: `-100vw`,
                ease: 'none',
                scrollTrigger: {
                    trigger: ContactParent.current,
                    start: `top top`,
                    toggleActions: 'play none none reverse'
                }
            })

        }

    })

    return(

        <div className="Contact" ref={ContactParent}>
            <div onClick={()=>router?.push('https://wa.me/+60199963139?text=Hello%20TrendyQ%20Marketing')}>
                <Image src={Whatsapp} alt="Whatsapp"/>
                <p>+601 9996 3139</p>
                <p>Feel free to call or message us with any inquiries</p>
            </div>
            <div onClick={()=>router?.push('https://www.facebook.com/profile.php?id=61568532200587&mibextid=ZbWKwL')}>
                <Image src={Facebook} alt="Facebook"/>
                <p>Trendy Q</p>
                <p>Check us out and follow us for more updates</p>
            </div>
            <div onClick={()=>router.push('mailto:admin@trendyqmarketing.com')}>
                <Image src={Email} alt="E-Mail"/>
                <p>admin@trendyqmarketing.com</p>
                <p>E-mail us for your special requests and inquiries</p>
            </div>
        </div>

    )

}