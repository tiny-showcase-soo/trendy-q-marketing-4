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

    const arrayContact = [
        useRef<HTMLDivElement|null>(null),
        useRef<HTMLDivElement|null>(null),
        useRef<HTMLDivElement|null>(null)
    ]

    useGSAP(()=>{

        const phoneWidth = window?.matchMedia('(max-width: 600px)')
        const laptopAndTabletWidth = window?.matchMedia('(min-width: 600px)')

        if(ContactParent.current){

            if(phoneWidth.matches){

                gsap.fromTo(arrayContact[0].current, {
                    boxShadow: 'none'
                },{
                    duration: 0.25,
                    ease: 'none',
                    boxShadow: '0 0 calc(var(--margin)*2) calc(var(--margin)/2) rgb(0, 230, 0)',
                    scrollTrigger: {
                        trigger: arrayContact[0].current,
                        start: `top center`,
                        end: `bottom center`,
                        onEnter: ()=>{
                            gsap.to(arrayContact[0].current, {
                                boxShadow: '0 0 calc(var(--margin)*2) calc(var(--margin)/2) rgb(0, 230, 0)',
                            })
                        },
                        onLeave: ()=>{
                            gsap.to(arrayContact[0].current, {
                                boxShadow: '0 0 0 0 rgb(0, 230, 0)',
                            })
                        },
                        onEnterBack: ()=>{
                            gsap.to(arrayContact[0].current, {
                                boxShadow: '0 0 calc(var(--margin)*2) calc(var(--margin)/2) rgb(0, 230, 0)',
                            })
                        },
                        onLeaveBack: ()=>{
                            gsap.to(arrayContact[0].current, {
                                boxShadow: '0 0 0 0 rgb(0, 230, 0)',
                            })
                        }
                    }
                })

                gsap.fromTo(arrayContact[1].current, {
                    boxShadow: 'none'
                },{
                    duration: 0.25,
                    ease: 'none',
                    boxShadow: '0 0 calc(var(--margin)*2) calc(var(--margin)/2) rgb(0, 0, 230)',
                    scrollTrigger: {
                        trigger: arrayContact[1].current,
                        start: `top center`,
                        end: `bottom center`,
                        onEnter: ()=>{
                            gsap.to(arrayContact[1].current, {
                                boxShadow: '0 0 calc(var(--margin)*2) calc(var(--margin)/2) rgb(0, 0, 230)',
                            })
                        },
                        onLeave: ()=>{
                            gsap.to(arrayContact[1].current, {
                                boxShadow: '0 0 0 0 rgb(0, 0, 230)',
                            })
                        },
                        onEnterBack: ()=>{
                            gsap.to(arrayContact[1].current, {
                                boxShadow: '0 0 calc(var(--margin)*2) calc(var(--margin)/2) rgb(0, 0, 230)',
                            })
                        },
                        onLeaveBack: ()=>{
                            gsap.to(arrayContact[1].current, {
                                boxShadow: '0 0 0 0 rgb(0, 0, 230)',
                            })
                        }
                    }
                })

                gsap.fromTo(arrayContact[2].current, {
                    boxShadow: 'none'
                },{
                    duration: 0.25,
                    ease: 'none',
                    boxShadow: '0 0 calc(var(--margin)*2) calc(var(--margin)/2) rgb(230, 0, 0)',
                    scrollTrigger: {
                        trigger: arrayContact[2].current,
                        start: `top center`,
                        end: `bottom center`,
                        onEnter: ()=>{
                            gsap.to(arrayContact[2].current, {
                                boxShadow: '0 0 calc(var(--margin)*2) calc(var(--margin)/2) rgb(230, 0, 0)',
                            })
                        },
                        onLeave: ()=>{
                            gsap.to(arrayContact[2].current, {
                                boxShadow: '0 0 0 0 rgb(230, 0, 0)',
                            })
                        },
                        onEnterBack: ()=>{
                            gsap.to(arrayContact[2].current, {
                                boxShadow: '0 0 calc(var(--margin)*2) calc(var(--margin)/2) rgb(230, 0, 0)',
                            })
                        },
                        onLeaveBack: ()=>{
                            gsap.to(arrayContact[2].current, {
                                boxShadow: '0 0 0 0 rgb(230, 0, 0)',
                            })
                        }
                    }
                })

            }

            if(laptopAndTabletWidth.matches){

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

            }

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
            <div ref={arrayContact[0]} onClick={()=>router?.push('https://wa.me/+60199963139?text=Hello%20TrendyQ%20Marketing')}>
                <Image src={Whatsapp} alt="Whatsapp"/>
                <p>+601 9996 3139</p>
                <p>Feel free to call or message us with any inquiries</p>
            </div>
            <div ref={arrayContact[1]} onClick={()=>router?.push('https://www.facebook.com/profile.php?id=61568532200587&mibextid=ZbWKwL')}>
                <Image src={Facebook} alt="Facebook"/>
                <p>Trendy Q</p>
                <p>Check us out and follow us for more updates</p>
            </div>
            <div ref={arrayContact[2]} onClick={()=>router.push('mailto:admin@trendyqmarketing.com')}>
                <Image src={Email} alt="E-Mail"/>
                <p>admin@trendyqmarketing.com</p>
                <p>E-mail us for your special requests and inquiries</p>
            </div>
        </div>

    )

}