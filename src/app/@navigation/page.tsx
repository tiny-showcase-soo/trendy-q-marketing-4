"use client"

import '../index.css'

import Navbar from "../../components/Navigation/navbar/page"
import Dropdown from "../../components/Navigation/dropdown/page"

import { useRef } from "react"

export default function Navigation(){

    const menuElement = useRef<HTMLElement|null>(null)

    const collectRef = (element: HTMLElement | null) => {

        menuElement.current = element

    }

    return(
        <>
            <Navbar assignRef={collectRef}/>
            <Dropdown menuElement={menuElement}/>
        </>
    )

}
