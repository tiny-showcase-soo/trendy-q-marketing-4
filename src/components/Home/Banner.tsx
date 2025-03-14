"use client"

import './style.css'

import Image from "next/image" 
import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { SplitText } from 'gsap/SplitText'
import { ScrollSmoother } from 'gsap/ScrollSmoother'

import BQueen from '../../../image/BQueen.png'
import RedPlus from '../../../image/RedPlus.png'
import Founder from '../../../image/Founder.png'

gsap.registerPlugin(SplitText, ScrollSmoother)

export default function Banner(){

    const sentence = useRef<HTMLParagraphElement|null>(null)
    const BannerParent = useRef<HTMLDivElement|null>(null)

    useGSAP(()=>{

        let toggleWord = 0

        if(sentence.current){

            const fontSize_sentence = parseFloat(getComputedStyle(sentence.current).fontSize)

            const split_sentence = new SplitText(sentence.current, {type: 'words'})

            gsap.set(split_sentence.words[split_sentence.words.length-1],
                {
                    width: fontSize_sentence*3
                }
            )

            const wordAnimationFunc = ()=>{

                if(toggleWord == 0){
                    split_sentence.words[split_sentence.words.length-1].textContent = 'Health'
                }else{
                    split_sentence.words[split_sentence.words.length-1].textContent = 'Journey'
                }
    
                const wordAnimation = gsap.from(split_sentence.words[split_sentence.words.length-1], 
                    {
                        duration: 0.25,
                        rotateX: '90deg',
                        y: 10,
                        onComplete: ()=>{
                            gsap.fromTo(split_sentence.words[split_sentence.words.length-1],
                                {
                                    rotateX: '0deg',
                                    y: 0,
                                },
                                {
                                    delay: 3,
                                    duration: 0.25,
                                    rotateX: '-90deg',
                                    y: -10,
                                    onComplete: ()=>{
                                        if(toggleWord == 0){
                                            toggleWord = 1
                                        }else{
                                            toggleWord = 0
                                        }
                                        wordAnimation.revert()
                                        wordAnimationFunc()
                                    }
                                }
                            )
                        }
                    }
                )    

            }

            wordAnimationFunc()

        }

    })

    return(

        <div ref={BannerParent} className="Banner">
            <div>
                <div>
                    <Image src={BQueen} alt="BQueen"/>
                    <Image src={RedPlus} alt="RedPlus"/>
                </div>
                <p ref={sentence}>Empowering Your Health</p>
            </div>
            <Image src={Founder} alt="Founder"/>
        </div>

    )

}
