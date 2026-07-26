import React ,{useState} from 'react'

export default function TextForm(props) {
  

    //make buttons here
    const handleOnChange =(event)=>{
        
        setText(event.target.value);
    }

    const handleUp =()=>{
      console.log("Upper Click");
      let newText = text.toLocaleUpperCase();
      setText(newText);
      props.showAlert("Converted to Uppercase","sucess");
    }

    const handleLow =()=>{
      let newText = text.toLocaleLowerCase();
      setText(newText);
      props.showAlert("Converted to Lowercase","sucess");
    }

    const handleClear =()=>{
      let newText = document.getElementById("myBox").value = " ";
      setText(newText);
      props.showAlert("Text Cleared","sucess");
    }

    const handleSpeak =()=>{
      let msg = new SpeechSynthesisUtterance();
      msg.text = text;
      window.speechSynthesis.speak(msg);
    } 

    const ControlCopy =()=>{
      navigator.clipboard.writeText(text);
      props.showAlert("Copied to Clipboard","sucess");
    };

    const [text, setText] =useState("");

  return (
    <>
    <div>
    <div className="container mb-3">
    <h1 className = 'mb-4' style={{color:props.mode==="dark"?"white":"black"}}>{props.heading}</h1>
    <textarea className="form-control my-3" id="myBox" rows="8" value={text} onChange={handleOnChange} style ={{backgroundColor:
      props.green === "green"
        ? "#118118"
        : props.mode === "dark"
        ? "#15446ad8"
        : "white",

    color:
      props.green === "green" || props.mode === "dark"
        ? "white"
        : "black",}}></textarea>
    </div>
    
    <button type="button" disabled={text.length===0} className={`btn ${props.green === "green" ? "btn-success" : "btn-primary"} mx-3 my-3`} onClick={handleUp}>Convert to Uppercase</button>
    <button type="button" disabled={text.length===0} className={`btn ${props.green === "green" ? "btn-success" : "btn-primary"} mx-3 my-3`} onClick={handleLow}>Convert to Lowercase</button>
    <button type="button" disabled={text.length===0} className={`btn ${props.green === "green" ? "btn-success" : "btn-primary"} mx-3 my-3`} onClick={handleClear}>Clear Text</button>
    <button type="button" disabled={text.length===0} className={`btn ${props.green === "green" ? "btn-success" : "btn-primary"} mx-3 my-3`} onClick={handleSpeak}>Speak Text</button>
    <button type="button" disabled={text.length===0} className={`btn ${props.green === "green" ? "btn-success" : "btn-primary"} mx-3 my-3`} onClick={ControlCopy}>Copy Text</button>

    </div>

    <div className="container my-3" style ={{backgroundColor:
      props.green === "green"
        ? "#118118"
        : props.mode === "dark"
        ? "#15446ad8"
        : "white",

    color:
      props.green === "green" || props.mode === "dark"
        ? "white"
        : "black"}}>
        <h2>Your Text Summary</h2>
        <p>{text.split(" ").filter((element)=>{return element.length !==0 }).length} words and {text.length} characters</p>
        <p>{0.008*text.split(" ").filter((element)=>{return element.length !==0 }).length} Minutes read</p>
        <h3>Preview</h3>
        <p>{text.length>0?text:"Nothing to preview"}</p>
        <p>{text.trim()=== "" ? 0 : text.split(/["\n"]+/).filter(sentence => sentence.trim()!=="").length} Sentences</p>
    </div>
        </>
  )
}
