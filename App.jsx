import React,{useEffect, useState} from "react";
function App(){
  let [length,setLength]=useState(8);
  let [password,setPassword]=useState("");
  let [allowNum,setAllowNum]=useState(false);
  let [allowSym,setAllowSym]=useState(false);

  let passGen=()=>{
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    let bigStr="";
    if(allowNum){
      str+="0123456789";
    }
    if(allowSym){
      str+="!@#$%^&*()-+";
    }
    console.log(Math.floor(Math.random()*str.length))
    for(let i=0;i<length;i++){
        bigStr+=str.charAt(Math.floor(Math.random()*str.length))
    }
    console.log(bigStr)
    setPassword(bigStr);
  }

  useEffect(()=>{
    passGen();
  },[length,allowNum,allowSym])

  return(
    <div>
      <h1>Password Generator</h1>
      <input type="text" placeholder="Enter length of password" style={{fontSize:"40px"}} value={password}/>
      <div>
        <input type="range"
        min={6}
        max={25}
        defaultValue={8}
        onChange={(e)=>setLength(e.target.value)}
        />
    
      <label> Length:{length}</label>
      <br/>
      <input type="checkbox" onChange={()=>setAllowNum(!allowNum)}/>
      <label>Allow numbers</label>
      <br/>
      <input type="checkbox" onChange={()=>setAllowSym(!allowSym)}/>
      <label>Allow symbols</label>
      </div>
    </div>
  )
}
export default App;