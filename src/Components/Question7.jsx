import { useEffect, useState } from "react"

export default function Question7(){
    const [sec, getSecond] = useState(0);
    const [run, setRun] = useState(null);
    useEffect(() => {
        let interval = null;
        if(run){
            interval = setInterval(() =>{
              getSecond((pr)=> pr +1);
            }, 1000);
            return () => clearInterval(interval);
        }
    }, [run]);
    return (
        <div>
          
          <div style={{}}>
            <h1 style={{width: "200px", height: "200px",border: "none", borderRadius: "50%", backgroundColor: "purple", color: "white", display: "flex", alignItems: "center", textAlign: "center", margin: "auto", padding: "auto"}}>{sec}</h1>
            </div>
            <div style={{width: "100%", display: "flex", gap: "9px", margin: "auto", justifyContent: "space-between"}}>

            <button 
            onClick={() => setRun(true)}
            style={{border: "none", backgroundColor: "pink", color: "black", margin: "auto", padding: "9px 15px",borderRadius: "5px"}}>Beginning</button>

            <button 
            onClick={() => setRun(false)}
            style={{border: "none", backgroundColor: "pink", color: "black",margin: "auto", padding: "9px 15px",borderRadius: "5px"}}>Stop</button>
            </div>
        </div>
    )
}