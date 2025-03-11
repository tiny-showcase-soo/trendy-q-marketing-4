"use client"

import '../index.css'

import Navbar from "../../components/Navigation/navbar/page"
import Dropdown from "../../components/Navigation/dropdown/page"

import { useRef } from "react"
import { usePathname } from 'next/navigation'

export default function Navigation(){

    const path: string = usePathname()

    console.log(typeof path)

    const functionP = (element: HTMLDivElement|null) => {
        menuElement.current = element
    }

    // const [functionP, setFunctionP] = useState<((element: HTMLDivElement | null)=>void)>(()=>
    //     (element: HTMLDivElement | null)=>{
    //         menuElement.current = element
    //     }
    // )
    const menuElement = useRef<HTMLDivElement|null>(null)

    return(
        <>
            <Navbar assignFunctionP={functionP} path={path}/>
            <Dropdown menuElement={menuElement} path={path}/>
        </>
    )

}
