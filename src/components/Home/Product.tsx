"use client"

//worked till here, paragraph is null because it cant work with ReactElement

import Image from "next/image"
import { ReactElement, useEffect, useState, useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"

import RedPlus from '../../../image/RedPlus.png'
import BQueen from '../../../image/BQueen.png'

gsap.registerPlugin(ScrollTrigger, SplitText)

export default function Product(){

    const [elements, setElements] = useState<ReactElement>()
    const paragraph = useRef<HTMLParagraphElement|null>(null)
    const ProductParent = useRef<HTMLDivElement|null>(null)

    useEffect(()=>{

        const laptopWidth = window?.matchMedia('(min-width: 1290px)')
        const lowerLaptopWidth = window?.matchMedia('(max-width: 1290px)')

        if(laptopWidth?.matches){

            const elements = (
                <>
                    <div>
                        <Image src={RedPlus} alt="RedPlus"/>
                        <p>Red Plus is a nutritious health drink traditionally used to support bio-function regulation. It is made from natural ingredients, including Maca extract, Saw Palmetto extract, Tongkat Ali, Pumpkin Seed extract, Lemon juice powder, and Green Apple juice powder. It helps improve blood circulation, enhance the immune system, support physical health, strengthen muscles, and rejuvenate skin elasticity. Red Plus helps maintain strength in healthy individuals and aids those who are weaker in regaining strength and improving overall body condition.</p>
                    </div>
                    <div>
                        <Image src={BQueen} alt="BQueen"/>
                        <p>B Queen is a comprehensive supplement for women&apos;s health, designed to support the endocrine system and address a variety of female physiological concerns. It is an oral healthcare product that helps regulate menstrual pain, manage leucorrhea, nourish the ovaries, balance hormones, enhance fertility, relieve menopausal symptoms, and promote blood circulation. Made from natural ingredients like Kacip Fatimah extract, Manjakani extract, Pueraria Mirifica extract, Wild Yam, Soy Lecithin, and Cranberry powder, B Queen provides multiple health benefits, including stress relief, enhancing feminine curves, improving complexion, and replenishing Qi and Blood. With over 20 health benefits, it is a valuable product for women&apos;s well-being.</p>
                    </div>
                </>
            )
            setElements(elements)

        }else if(lowerLaptopWidth?.matches){

            const randomNum = Math.random()

            if(randomNum < 0.5){
                const elements = (
                    <div>
                        <Image src={RedPlus} alt="RedPlus"/>
                        <p ref={paragraph}>Red Plus is a nutritious health drink traditionally used to support bio-function regulation. It is made from natural ingredients, including Maca extract, Saw Palmetto extract, Tongkat Ali, Pumpkin Seed extract, Lemon juice powder, and Green Apple juice powder. It helps improve blood circulation, enhance the immune system, support physical health, strengthen muscles, and rejuvenate skin elasticity. Red Plus helps maintain strength in healthy individuals and aids those who are weaker in regaining strength and improving overall body condition.</p>
                    </div>
                )
                setElements(elements)
            }else if(randomNum > 0.5 || randomNum == 0.5){
                const elements = (
                    <div>
                        <Image src={BQueen} alt="BQueen"/>
                        <p ref={paragraph}>B Queen is a comprehensive supplement for women&apos;s health, designed to support the endocrine system and address a variety of female physiological concerns. It is an oral healthcare product that helps regulate menstrual pain, manage leucorrhea, nourish the ovaries, balance hormones, enhance fertility, relieve menopausal symptoms, and promote blood circulation. Made from natural ingredients like Kacip Fatimah extract, Manjakani extract, Pueraria Mirifica extract, Wild Yam, Soy Lecithin, and Cranberry powder, B Queen provides multiple health benefits, including stress relief, enhancing feminine curves, improving complexion, and replenishing Qi and Blood. With over 20 health benefits, it is a valuable product for women&apos;s well-being.</p>
                    </div>
                )
                setElements(elements)
            }

        }

    }, [])

    useGSAP(()=>{

        console.log(paragraph.current)

        const lowerLaptopWidth = window?.matchMedia('(max-width: 1290px)')

        if(lowerLaptopWidth?.matches && document.readyState == 'complete'){

            const splitParagraph = new SplitText(paragraph.current, {type: 'words'})

            gsap.to(ProductParent.current, {
                scrollTrigger: {
                    trigger: ProductParent.current,
                    scrub: true,
                    pin: true,
                    pinSpacing: true,
                    start: `top top`,
                    end: `bottom top`,
                    toggleActions: 'play none none reverse'
                }
            })

            gsap.to(splitParagraph.words, {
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

    })

    return(

        <div className="Product" ref={ProductParent}>
            {elements}
        </div>

    )

}