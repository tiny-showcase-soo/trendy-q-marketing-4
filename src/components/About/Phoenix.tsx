'use client'

import Image from "next/image"
import Phoenix from '../../../svg/Red_Phoenix.svg'

export default function PhoenixBack(){

    return(
        <div className="Phoenix">
            <Image src={Phoenix} alt=""/>
        </div>
    )

}

