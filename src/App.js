import logo from "./logo.svg";
import "./App.css";
import { useState } from "react";

function App() {
  const data = [
    { id: 1, title: "What is React?", content: "React is a UI library.React is a UI libraryReact is a UI libraryReact is a UI library" },
    { id: 2, title: "What is useState?", content: "useState manages state." },
    { id: 3, title: "What is JSX?", content: "JSX lets you write HTML in JS." },
  ];
  
  const [open, setOpen ] = useState(false)
  const toggle = (id) =>{
    setOpen(id===open ? "null": id)
  }
  return (
    <div className="App">
     {data.map((val,idx)=>(
      <>
      <div onClick={()=>toggle(val.id)}>{val.title}</div>
      {open===val.id &&
      <div style={{backgroundColor: '#0000FF'}}>{val.content}
        </div>}
      </>
     ))}
    </div>
  );
}

export default App;
