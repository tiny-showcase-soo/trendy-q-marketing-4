// 'use client'

// import p5 from "p5";
// import Matter from "matter-js";
// import { useEffect, useRef } from "react";

// export default function Bubbles() {
//     const canvasRef = useRef<HTMLDivElement | null>(null);

//     useEffect(() => {
//         if (typeof window !== 'undefined') {
//             const sketch = (p: p5) => {

//                 const {Engine, Body, Bodies, Composite, Render, Runner} = Matter

//                 let engine, render


//                 class Circle{

//                 }

//                 p.setup = () => {
//                     p.noCanvas()

//                     engine = Engine.create()

//                     render = Render.create({
//                         element: canvasRef.current as HTMLDivElement,
//                         engine: engine
//                     })

//                     Render.run(render)

//                     render? console.log('Render initialised') : console.log('Render not initialised')
//                 };

//                 p.draw = () => {




//                 };
//             };

//             const myP5 = new p5(sketch, canvasRef.current!);

//             return () => {
//                 myP5.remove();
//             };
//         }
//     }, []);

//     return <div ref={canvasRef}></div>;
// }