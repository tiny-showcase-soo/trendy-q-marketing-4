"use client"

import './style.css'

import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { SplitText } from 'gsap/SplitText'
import Image from "next/image" 

import BQueen from '../../image/BQueen.png'
import RedPlus from '../../image/RedPlus.png'
import Founder from '../../image/Founder.png'
import { Context } from 'vm'

gsap.registerPlugin(SplitText)

export function Banner(){

    useGSAP(()=>{
        const sentence = document.querySelector('.Banner > div > p')
        let toggleWord = 0

        if(sentence){

            const split_sentence = new SplitText(sentence, {type: 'words'})

            gsap.set(split_sentence.words[split_sentence.words.length-1],
                {
                    width: 90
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

        <div className="Banner">
            <div>
                <div>
                    <Image src={BQueen} alt="BQueen"/>
                    <Image src={RedPlus} alt="RedPlus"/>
                </div>
                <p>Empowering Your Health</p>
            </div>
            <Image src={Founder} alt="Founder"/>
        </div>

    )

}

export default function Index(){

    return(

        <Banner/>

    )

}