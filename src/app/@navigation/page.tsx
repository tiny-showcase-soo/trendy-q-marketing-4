"use client"

import '../index.css'

import Navbar from "../../components/Navigation/navbar/page"
import Dropdown from "../../components/Navigation/dropdown/page"

import { useRef } from "react"

export default function Navigation(){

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
            <Navbar assignFunctionP={functionP}/>
            <Dropdown menuElement={menuElement}/>
        </>
    )

}
