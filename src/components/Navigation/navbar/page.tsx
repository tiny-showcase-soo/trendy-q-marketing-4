"use client"

import '../../../app/index.css'

import Image from "next/image"
import Link from "next/link"
import { useState, useEffect, useRef, ReactElement } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { MorphSVGPlugin } from "gsap/all"

import Phoenix from '../../../../svg/Phoenix_Silver.svg'
import WordLogo from '../../../../svg/WordLogo.svg'

gsap.registerPlugin(MorphSVGPlugin)

export default function Navbar({assignRef}:
    {
        assignRef: (element: HTMLElement | null) => void
    }
){

    const [pathName, setPathName] = useState('')
    const [destinedPath, setDestinedPath] = useState<ReactElement>()

    useEffect(()=>{
        if(typeof window !== 'undefined'){
            setPathName(window.location.pathname)
        }
    }, [])

    if (pathName === '/'){
        const path = (
            <Link href="/about">ABOUT US</Link>
        )
        setDestinedPath(path)
    }else if(pathName === '/about'){
        const path = (
            <Link href="/">HOME</Link>
        )
        setDestinedPath(path)
    }

    const menu = useRef<HTMLDivElement>(null)
    const group = useRef<SVGGElement>(null)
    const path1 = useRef<SVGPathElement>(null)
    const path2 = useRef<SVGPathElement>(null)
    const path3 = useRef<SVGPathElement>(null)

    useGSAP(()=>{

        const path1Attr = path1.current?.getBoundingClientRect() as DOMRect
        const path2Attr = path2.current?.getBoundingClientRect() as DOMRect

        const distance = path2Attr?.y - path1Attr?.y

        if(document.readyState == "complete"){
        
            let toggle = 0
    
            menu.current?.addEventListener('click', ()=>{
                if(toggle === 0){
                    gsap.to(menu.current, {
                        duration: 0.25,
                        backgroundColor: 'white',
                        ease: 'none'
                    })

                    gsap.to(group.current, {
                        duration: 0.25,
                        stroke: 'rgb(25, 25, 25)'
                    })

                    gsap.to(path1.current, {
                        duration: 0.25,
                        rotateZ: `45deg`,
                        y: `${distance/4}px`,
                        transformOrigin: 'center',
                        ease: 'none'
                    })
    
                    gsap.to(path2.current, {
                        duration: 0.25,
                        scale: 0,
                        ease: 'none'
                    })
    
                    gsap.to(path3.current, {
                        duration: 0.25,
                        rotateZ: `-45deg`,
                        y: `-${distance/4}px`,
                        transformOrigin: 'center',
                        ease: 'none',
                    })
    
                    toggle = 1

                }else if(toggle === 1){
                    gsap.to(menu.current, {
                        duration: 0.25,
                        backgroundColor: 'rgb(25, 25, 25)',
                        ease: 'none'
                    })

                    gsap.to(group.current, {
                        duration: 0.25,
                        stroke: 'white'
                    })

                    gsap.to(path1.current, {
                        duration: 0.25,
                        rotateZ: `0deg`,
                        y: 0,
                        ease: 'none'
                    })
    
                    gsap.to(path2.current, {
                        duration: 0.25,
                        scale: 1,
                        ease: 'none'
                    })
    
                    gsap.to(path3.current, {
                        duration: 0.25,
                        rotateZ: `0deg`,
                        y: 0,
                        ease: 'none'
                    })
    
                    toggle = 0
                    
                }
            })

        }

    })

    const multiRef = (element: HTMLDivElement|null) => {
        assignRef(element)
        menu.current = element
    }

    return(

        <nav className="Navbar">
            <div>
                <Image src={Phoenix} alt=""/>
                <Image src={WordLogo} alt=""/>
            </div>
            {destinedPath}
            <Link href="https://system.trendyqmarketing.com/">LOGIN & SHOP</Link>
            <div ref={multiRef}>
                <svg width="60" height="60" version="1.1" viewBox="0 0 15.875 15.875" xmlns="http://www.w3.org/2000/svg">
                    <g ref={group} stroke="#fff" strokeLinecap="round" strokeWidth=".45">
                        <path ref={path2} d="m3.8599 7.9375h8.1552"/>
                        <path ref={path1} d="m3.8599 5.0453h8.1552"/>
                        <path ref={path3} d="m3.8599 10.735h8.1552"/>
                    </g>
                </svg>
            </div>
        </nav>

    )

}

