"use client"

import '../../../app/index.css'

import Link from "next/link"
import { useEffect, useState, useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"

export default function Dropdown({menuElement}:
    {
        menuElement: React.RefObject<HTMLElement | null>
    }
){

    const [path, setPath] = useState<string>('')
    const dropdown = useRef<HTMLDivElement|null>(null)
    const dropdownParent = useRef<HTMLDivElement>(null)

    useEffect(()=>{

        if(typeof window != "undefined"){
            setPath(window.location.pathname)
        }

    }, [])

    useGSAP(()=>{

        const menu = menuElement.current as HTMLElement
        let toggle: boolean = false

        menu?.addEventListener('click', ()=>{

            const menuAttr = menu.getBoundingClientRect() as DOMRect
            const dropdownAttr = dropdown.current?.getBoundingClientRect() as DOMRect

            const top = menuAttr?.bottom + 50
            const left = menuAttr?.left - dropdownAttr?.width + menuAttr?.width
            const right = window.innerWidth - menuAttr?.left + menuAttr.width

            if(!toggle){

                gsap.to(dropdownParent.current, {
                    duration: 0.25,
                    ease: 'none',
                    opacity: 1,
                    pointerEvents: 'auto',
                    onStart: ()=>{
                        gsap.set(menu, {
                            pointerEvents: 'none'
                        })
                    }
                })

                gsap.fromTo(dropdown.current, {
                    top: `${top}px`,
                    left: `${left + right}px`,
                    opacity: 0
                },{
                    delay: 0.25,
                    duration: 0.25,
                    ease: 'none',
                    top: `${top}px`,
                    left: `${left}px`,
                    opacity: 1,
                    onComplete: ()=>{
                        toggle=true
                        gsap.set(menu, {
                            pointerEvents: 'auto'
                        })
                    }
                })

            }else if(toggle){

                gsap.to(dropdownParent.current, {
                    duration: 0.25,
                    ease: 'none',
                    opacity: 0,
                    pointerEvents: 'none',
                    onStart: ()=>{
                        gsap.set(menu, {
                            pointerEvents: 'none'
                        })
                    }
                })

                gsap.fromTo(dropdown.current, {
                    left: `${left}px`,
                    top: `${top}px`,
                    opacity: 1,
                },{
                    duration: 0.25,
                    ease: 'none',
                    top: `${top}px`,
                    left: `${left + right}px`,
                    opacity: 0,
                    onComplete: ()=>{
                        toggle=false
                        gsap.set(menu, {
                            pointerEvents: 'auto'
                        })
                    }
                })

            }

        })

    })

    return(

        <div className="Dropdown" ref={dropdownParent}>
            <div ref={dropdown}>
                <nav>
                    {
                        path == "/" && (
                            <Link href = "/about">ABOUT US</Link>
                        )
                    }
                    {
                        path == "/about" && (
                            <Link href = "/">HOME</Link>
                        )
                    }
                    <Link href="">LOGIN & SHOP</Link>
                </nav>
            </div>
        </div>

    )

}