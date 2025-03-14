"use client"

import '@/components/Home/style.css'

import Image from "next/image"
import { useEffect, useState, useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"

import RedPlus from '../../../image/RedPlus.png'
import BQueen from '../../../image/BQueen.png'

gsap.registerPlugin(ScrollTrigger, SplitText)

export default function Product(){

    const [laptopWidth, setLaptopWidth] = useState<MediaQueryList|null>(null)
    const [notLaptopWidth, setNotLaptopWidth] = useState<MediaQueryList|null>(null)
    const [random, setRandom] = useState<number>(0.5)
    const ProductParent = useRef<HTMLDivElement|null>(null)
    const paragraph = useRef<HTMLParagraphElement|null>(null)

    const arrayProduct = [
        useRef<HTMLDivElement|null>(null),
        useRef<HTMLDivElement|null>(null)
    ]

    useEffect(()=>{

        const laptopWidth = window?.matchMedia('(min-width: 1290px)')
        setLaptopWidth(laptopWidth)
        const lowerLaptopWidth = window?.matchMedia('(max-width: 1290px)')
        setNotLaptopWidth(lowerLaptopWidth)
        const randomChooser = Math.random() + 0.5
        setRandom(randomChooser)

    }, [])

    useGSAP(()=>{
        if(document.readyState == 'complete' && ProductParent.current){

            gsap.to(ProductParent.current, {
                scrollTrigger: {
                    trigger: ProductParent.current,
                    scrub: true,
                    pin: true,
                    pinSpacing: false,
                    start: `top top`,
                    end: `bottom-=1 top`,
                    toggleActions: 'play none none reverse',
                    onLeave: ()=>{
                        gsap.to(ProductParent.current, {
                            duration: 0.25,
                            x: `-100vw`,
                            ease: 'none'
                        })
                    },
                    onEnterBack: ()=>{
                        gsap.to(ProductParent.current, {
                            duration: 0.25,
                            x: 0,
                            ease: 'none'
                        })
                    }
                }
            })

        }
    })

    useGSAP(()=>{

        if(document.readyState == 'complete' && laptopWidth?.matches && ProductParent.current && arrayProduct[0].current && arrayProduct[1].current){

            console.log('running')

            gsap.fromTo(arrayProduct[0].current, {
                opacity: 0,
                y: 50
            },{
                duration: 0.25,
                opacity: 1,
                y: 0,
                scrollTrigger: {
                    trigger: ProductParent.current,
                    start: `top+=${window?.innerHeight/4} center`,
                    toggleActions: 'play none none reverse',
                }
            })

            gsap.fromTo(arrayProduct[1].current, {
                opacity: 0,
                y: 50
            },{
                duration: 0.25,
                opacity: 1,
                y: 0,
                scrollTrigger: {
                    trigger: ProductParent.current,
                    start: `top+=${window?.innerHeight/2} center`,
                    toggleActions: 'play none none reverse',
                }
            })

        }

    }, [laptopWidth])

    useGSAP(()=>{

            if(notLaptopWidth?.matches && paragraph.current){

                const splitParagraph = new SplitText(paragraph.current, {type: 'words'})
    
                gsap.fromTo(splitParagraph.words, {
                    opacity: 0.25,
                },{
                    opacity: 1,
                    stagger: {
                        each: 0.25,
                        from: 0
                    },
                    scrollTrigger: {
                        trigger: ProductParent.current,
                        scrub: true,
                        start: `top top`,
                        end: `bottom top`,
                        toggleActions: 'play none none reverse'
                    }
                })
    
            }

    }, [notLaptopWidth])

    return(

        <div className="Product" ref={ProductParent}>
            {
                laptopWidth?.matches && (
                    <>
                        <div ref={arrayProduct[0]}>
                            <Image src={RedPlus} alt="RedPlus"/>
                            <p>Red Plus is a nutritious health drink traditionally used to support bio-function regulation. It is made from natural ingredients, including Maca extract, Saw Palmetto extract, Tongkat Ali, Pumpkin Seed extract, Lemon juice powder, and Green Apple juice powder. It helps improve blood circulation, enhance the immune system, support physical health, strengthen muscles, and rejuvenate skin elasticity. Red Plus helps maintain strength in healthy individuals and aids those who are weaker in regaining strength and improving overall body condition.</p>
                        </div>
                        <div ref={arrayProduct[1]}>
                            <Image src={BQueen} alt="BQueen"/>
                            <p>B Queen is a comprehensive supplement for women&apos;s health, designed to support the endocrine system and address a variety of female physiological concerns. It is an oral healthcare product that helps regulate menstrual pain, manage leucorrhea, nourish the ovaries, balance hormones, enhance fertility, relieve menopausal symptoms, and promote blood circulation. Made from natural ingredients like Kacip Fatimah extract, Manjakani extract, Pueraria Mirifica extract, Wild Yam, Soy Lecithin, and Cranberry powder, B Queen provides multiple health benefits, including stress relief, enhancing feminine curves, improving complexion, and replenishing Qi and Blood. With over 20 health benefits, it is a valuable product for women&apos;s well-being.</p>
                        </div>
                    </>
                )
            }
            {
                notLaptopWidth?.matches && (
                    random && (
                        (random >= 1 && (
                            <div>
                                <Image src={RedPlus} alt="RedPlus"/>
                                <p ref={paragraph}>Red Plus is a nutritious health drink traditionally used to support bio-function regulation. It is made from natural ingredients, including Maca extract, Saw Palmetto extract, Tongkat Ali, Pumpkin Seed extract, Lemon juice powder, and Green Apple juice powder. It helps improve blood circulation, enhance the immune system, support physical health, strengthen muscles, and rejuvenate skin elasticity. Red Plus helps maintain strength in healthy individuals and aids those who are weaker in regaining strength and improving overall body condition.</p>
                            </div>
                        )) ||
                        (random < 1 && (
                            <div>
                                <Image src={BQueen} alt="BQueen"/>
                                <p ref={paragraph}>B Queen is a comprehensive supplement for women&apos;s health, designed to support the endocrine system and address a variety of female physiological concerns. It is an oral healthcare product that helps regulate menstrual pain, manage leucorrhea, nourish the ovaries, balance hormones, enhance fertility, relieve menopausal symptoms, and promote blood circulation. Made from natural ingredients like Kacip Fatimah extract, Manjakani extract, Pueraria Mirifica extract, Wild Yam, Soy Lecithin, and Cranberry powder, B Queen provides multiple health benefits, including stress relief, enhancing feminine curves, improving complexion, and replenishing Qi and Blood. With over 20 health benefits, it is a valuable product for women&apos;s well-being.</p>
                            </div>
                        ))
                    )
                )
            }
        </div>

    )

}