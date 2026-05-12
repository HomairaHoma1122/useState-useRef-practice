import { useRef, useState } from "react"

export default function Question8() {
    const [number, setNumber] = useState({num1: 0, num2: 0})
    const [res, setRes] = useState(null);
    const ref = useRef(0);
    function click() {
        setRes(number.num1+number.num2)
        ref.current++;
    }
    return (
        <div>
            <div style={{display: "flex", width: "100%", gap: "12px"}}>
            <input value={number.num1} onChange={(e) =>setNumber({...number, num1: Number(e.target.value)})} style={{padding: "9px 19px", border: "1px solid black", width: "100%"}}
             type="text" placeholder="num 1"/>
            <input value={number.num2} onChange={(e) =>setNumber({...number, num2: Number(e.target.value)})} style={{padding: "9px 19px", border: "1px solid black", width: "100%"}} type="text" placeholder="num 2"/>
            <button onClick={click}>Calculater</button>
            </div> 
            <h1>{res}</h1>
            <h1>used this calculater {ref.current} times</h1>
        </div>
    )
}