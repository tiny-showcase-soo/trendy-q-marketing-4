"use client"

import '../../../app/index.css'

import Link from "next/link"
import { useEffect, useState, useRef, ReactElement } from "react"
import { usePathname } from 'next/navigation'
import gsap from "gsap"
import { useGSAP } from "@gsap/react"

export default function Dropdown({menuElement}:
    {
        menuElement: React.RefObject<HTMLElement | null>
    }
){

    const path = usePathname()
    const [currentPath, setCurrentPath] = useState<ReactElement>()
    const dropdown = useRef<HTMLDivElement|null>(null)
    const dropdownParent = useRef<HTMLDivElement>(null)

    useEffect(()=>{

        if(path === '/'){
            const loadPath = (
                <Link href="/about">ABOUT US</Link>
            )
            setCurrentPath(loadPath)
        }else if(path === '/about'){
            const loadPath = (
                <Link href="/">HOME</Link>
            )
            setCurrentPath(loadPath)
        }

    }, [path])

    useGSAP(()=>{

        const menu = menuElement.current as HTMLElement
        let toggle: boolean = false

        menu?.addEventListener('click', ()=>{

            const menuAttr = menu.getBoundingClientRect() as DOMRect
            const dropdownAttr = dropdown.current?.getBoundingClientRect() as DOMRect

            const top = menuAttr?.bottom + menuAttr?.top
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
                    {currentPath}
                    <Link href="https://system.trendyqmarketing.com/">LOGIN & SHOP</Link>
                </nav>
            </div>
        </div>

    )

}