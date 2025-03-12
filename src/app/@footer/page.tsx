"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"

import Phoenix from '../../../svg/Phoenix_Silver.svg'
import WordLogo from '../../../svg/WordLogo.svg'

export default function Footer(){

    const path = usePathname()

    return (

        <div className="Footer">
            <div>
                <Image src={Phoenix} alt="Logo"/>
                <Image src={WordLogo} alt="Logo"/>
                <p>(202403209493) (003632319-W)</p>
            </div>
            <div>
                <p>PAGES</p>
                {path == '/' && (
                    <Link href="/about">ABOUT US</Link>
                )}
                {path == '/about' && (
                    <Link href="/">HOME</Link>
                )}
                <Link href="">LOGIN & SHOP</Link>
                <Link href="/pp">PRIVACY POLICY</Link>
                <Link href="/rp">REFUND POLICY</Link>
                <Link href="/tc">TERMS & CONDITIONS</Link>
            </div>
        </div>

    )

}