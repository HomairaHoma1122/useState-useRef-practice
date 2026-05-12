import { useState } from "react";
export default function Question6(){
    const [info, setInfo] = useState({name: "", email: ""})
    return (
        <div>
            <div style={{display: "flex", justifyContent: "space-between", }}>
            <input
            value={info.name}
            onChange={(hadisa) => setInfo({...info, name: hadisa.target.value})}
             style={{border: "1px solid black"}}
             type="text"
             placeholder="Set your name"/>

            <input
             value={info.email}
             onChange={(hadisa) => setInfo({...info, email: hadisa.target.value})}
             style={{border: "1px solid black"}}
             type="email"
             placeholder="Set the email"
             />
               </div>
             <h1 style={{fontSize: "19px", fontFamily: "monospace"}}>You are {info.name} and it's your email {info.email} .</h1>
         
        </div>
    )
}