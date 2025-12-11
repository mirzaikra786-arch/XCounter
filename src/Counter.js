import { useState } from "react";

export default function Counter(){

const [count, setCount] = useState(0);

const handleIncrement=()=>{
    setCount((pre)=> pre+1);
}

const handleDecrement=()=>{
    setCount((pre)=> pre-1);
}
   
     return (
         <>
        <div style={{fontFamily:"-apple-system"}}>
      <h1>Counter App </h1> <br/>
       Count: {count} <br/> <br/>
      <button onClick={handleIncrement}> Increment </button>
      <button onClick={handleDecrement}> Decrement </button>
      </div>
    </>
     );
 }