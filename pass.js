import React, {useState} from "react";
import ReactDom from "react-dom/client";

function Pass(){

    const [Password, setPassword] = useState("qerjhflia");
    const [length, setlength] = useState("10");
    const [numChange, setnumChange] = useState(false);
    const [charChange, setcharChange] = useState(false);
    


    return(
    <>
    <div id="box">
    <h1>Password is : {Password}</h1>
    
    <div className="boxi">
    <label>Length : {length}</label>
    <input type="range" min={5} max={50} onChange={(e)=>setlength(e.target.value)}/>
    </div>

    <div className="boxi">
    <label>Use Characters</label>
    <input type="checkbox" defaultChecked={setcharChange}/>
    </div>

    <div className="boxi">
    <label>Use Numbers</label>
    <input type="checkbox" defaultChecked={setnumChange}/>
    </div>
    </div>
    
    </>
    );

}


ReactDom.createRoot(document.getElementById("root")).render(<Pass/>);



