"use client"

import './style.css'

import Image from "next/image"
import { useRouter } from "next/navigation"

import Whatsapp from '../../../image/Whatsapp.png'
import Facebook from '../../../image/Facebook.png'
import Email from '../../../image/email.png'

export default function Contact(){

    const router = useRouter()

    return(

        <div className="Contact">
            <div onClick={()=>router?.push('https://wa.me/+60199963139?text=Hello%20TrendyQ%20Marketing')}>
                <Image src={Whatsapp} alt="Whatsapp"/>
                <p>Feel free to call or message us with any inquiries</p>
            </div>
            <div onClick={()=>router?.push('https://www.facebook.com/profile.php?id=61568532200587&mibextid=ZbWKwL')}>
                <Image src={Facebook} alt="Facebook"/>
                <p>Check us out and follow us for more updates</p>
            </div>
            <div onClick={()=>router.push('mailto:admin@trendyqmarketing.com')}>
                <Image src={Email} alt="E-Mail"/>
                <p>E-mail us for your special requests and inquiries</p>
            </div>
        </div>

    )

}