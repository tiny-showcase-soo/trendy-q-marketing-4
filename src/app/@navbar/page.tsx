"use client"

import Image from "next/image"
import Link from "next/link"
import { useState, useEffect, JSX } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { MorphSVGPlugin } from "gsap/all"

import Phoenix from '../../../svg/Phoenix_Silver.svg'
import WordLogo from '../../../svg/WordLogo.svg'

gsap.registerPlugin(MorphSVGPlugin)

export default function Navbar(){

    const [pathName, setPathName] = useState<string>('')

    useEffect(()=>{
        if(typeof window != 'undefined'){
            setPathName(window.location.pathname)
        }
    }, [])

    let path: JSX.Element | null = null

    if (pathName == '/'){
        path = (
            <Link href="/">ABOUT US</Link>
        )
    }else if(pathName == '/about'){
        path = (
            <Link href="/">HOME</Link>
        )
    }

    useGSAP(()=>{

        const DropdownToggle: HTMLDivElement | null = document.querySelector('.Navbar > :nth-child(4)')

        DropdownToggle?.addEventListener('click', ()=>
            {
                gsap.to("#menu", {
                    duration: 0.25, 
                    morphSVG: "#close"
                })
            }
        )

    })

    return(

        <nav className="Navbar">
            <div>
                <Image src={Phoenix} alt=""/>
                <Image src={WordLogo} alt=""/>
            </div>
            {path}
            <Link href="https://system.trendyqmarketing.com/">LOGIN & SHOP</Link>
            <div>
                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="white">
                    <path id="menu" d="M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z"/>
                    <path id="close" d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"/>
                </svg>
            </div>
        </nav>

    )

}

