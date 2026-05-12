
import Question6 from "./Components/Question6";
import Question7 from "./Components/Question7";
import Question8 from "./Components/Question8";

export default function App(){
  
  return (
    <div>
      <h1 style={{textAlign: "center", width: "fix-content", padding: "8px 12px", color: "blue", borderRadius: "9px", border: "1.5px solid blue"}}>Lub Menual Question 6 to Question 8</h1>

      <Question6/>
      <Question7/>
      <h1>Question 8</h1>
      <Question8/>
    </div>
  )
}