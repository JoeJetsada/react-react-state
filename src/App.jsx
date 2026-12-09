import "./App.css";
import React, { useState } from "react";

function App() {
  const [message,setMessge] = useState("Greeting Message");
  return (
    <div className="App">
      <div className="greeting-container" >{message}</div>
      <div className="buttons">
        <button onClick={()=>setMessge("สวัสดี!")}>สวัสดี!</button>
        <button onClick={()=>setMessge("Hi!")}>Hi!</button>
        <button onClick={()=>setMessge("你好!")}>你好!</button>
      </div>
    </div>
  );
}

export default App;
