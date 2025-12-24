import React, {useState} from 'react';

export default function TextForm(props) {
    const[text, setText] = useState('')

    const handleUpClick = ()=> {
        let newText = text.toUpperCase();
        setText(newText);
        props.showAlert("Text converted to Uppercase", "success");
    }
    
    const handleLowClick = ()=> {
      let newText = text.toLowerCase();
      setText(newText);
      props.showAlert("Text converted to Lowercase", "success");
    }

    const handleCapitalizeClick = ()=> {
      setText(
        text.replace(/(^\w|[.!?]\s*\w)/g, char => char.toUpperCase())
      );
      props.showAlert("Text is Capilatized", "success");
    }

    const handleTrimClick = ()=> {
      let newText = text.split(/[ ]+/);
      setText(newText.join(" "));
      props.showAlert("Extra spaces have been removed", "success");
    }

    const handleClearClick = ()=> {
      let newText = "";
      setText(newText);
      props.showAlert("Text cleared", "success");
    }

    const handleCopy = ()=> {
      var newText = document.getElementById("myBox");
      newText.select();
      navigator.clipboard.writeText(newText.value);
      props.showAlert("Text copied to clipboard", "success");
    }

    const handleOnChange = (event)=> {
        setText(event.target.value);
    } 

    const wordCount = text.trim().length === 0 ? 0 : text.trim().split(/\s+/).length;
    
  return (
    <>
    <div className="container">
      <div className="mb-3">
      <h1>{props.heading}</h1>
      <textarea className="form-control textbox" value={text} onChange={handleOnChange} style={{backgroundColor: props.mode === 'dark'?'rgba(34, 33, 33, 1)':'white', color: props.mode === 'dark'?'white':'black'}} id="myBox" rows="8"></textarea>
      </div>
      <button className={`btn btn-${props.pmode} mx-1`} onClick={handleUpClick}>Convert to Uppercase</button>
      <button className={`btn btn-${props.pmode} mx-1`} onClick={handleLowClick}>Convert to Lowercase</button>
      <button className={`btn btn-${props.pmode} mx-1`} onClick={handleCapitalizeClick}>Capitalize</button>
      <button className={`btn btn-${props.pmode} mx-1`} onClick={handleTrimClick}>Remove Extra Spaces</button>
      <button className={`btn btn-${props.pmode} mx-1`} onClick={handleCopy}>Copy</button>
      <button className={`btn btn-outline-${props.pmode} mx-1`} onClick={handleClearClick}>Clear</button>
    </div>

    <div className="container my-3">
      <h3>Your Text Summary</h3>
      <p>{wordCount} words and {text.replace(/\s/g, "").length} characters</p>
      <p>{0.008 * wordCount.toFixed(4)} minutes read</p>
      <h3>Preview</h3>
      <p>{text.length>0 ? text : "Enter something to preview it here"}</p>
    </div>
    </>
  )
}
