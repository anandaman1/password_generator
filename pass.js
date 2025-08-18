import React, {useEffect, useState} from "react";
import ReactDom from "react-dom/client";

function Pass(){

    const [Password, setPassword] = useState("");
    const [length, setlength] = useState("10");
    const [numChange, setnumChange] = useState(false);
    const [charChange, setcharChange] = useState(false);
    
    
    
    
    function genpass(){
        let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
        if(numChange) str += "0123456789"
        if(charChange) str += "!@#$%^&*()-_{}"
        
        let pass = "";
        
        for(let i=0; i<length; i++){
            pass += str[Math.floor(Math.random()*str.length)];
        }

        setPassword(pass);
        

        // useEffect(()=>{
    
        // },[numChange]);
        // useEffect(()=>{
    
        // },[charChange]);
        
    };

    useEffect(()=>{
        genpass();
    },[length,numChange,charChange])
   




    return(
    <>
    <div id="box">
    <h1>{Password}</h1>
    
    <div className="boxi">
    <label>Length : {length}</label>
    <input type="range" min={5} max={18} onChange={(e)=>setlength(e.target.value)}/>
    </div>

    <div className="boxi">
    <label>Use Characters</label>
    <input type="checkbox" defaultChecked={setcharChange} onChange={()=>setcharChange(!charChange)}/>
    </div>

    <div className="boxi">
    <label>Use Numbers</label>
    <input type="checkbox" defaultChecked={setnumChange} onChange={()=>setnumChange(!numChange)}/>
    </div>
    </div>
    
    </>
    );
}
ReactDom.createRoot(document.getElementById("root")).render(<Pass/>);



