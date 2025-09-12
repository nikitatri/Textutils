import React, {useState} from "react";
 

export default function TextForm(props) {
   const [Text, setText] = useState("");
   const handleClick = ()=>{
    console.log("button was clicked")
    let newText = Text.toUpperCase();
    setText(newText);

   }
    const handleClickLower = ()=>{
    console.log("button was clicked")
    let newText = Text.toLowerCase();
    setText(newText);

   }
   const handleCopy = ()=>{
    var text = document.getElementById("mybox");
    text.select();
    navigator.clipboard.writeText(text.value);
   }
   const handleExtraSpaces = ()=>{
    let newText = Text.split(/[ ]+/);
    setText(newText.join(" "));
   }
   const handleOnChange = (event)=>{
    console.log("on change")
    setText(event.target.value)
   }
  return (
    <>
    <div className="container my-3">
      <h1>{props.heading}</h1>
      <div class="mb-3 ">
        <label for="exampleFormControlInput1" class="form-label">
          Email address
        </label>
        <input
          type="email"
          class="form-control"
          id="mybox"
          placeholder="name@example.com"
        />
      </div>
      <div class="mb-3">
        <label for="exampleFormControlTextarea1" class="form-label">
          
        </label>
        <textarea
          class="form-control" value={Text} onChange = {handleOnChange}
          id="exampleFormControlTextarea1"
          rows="3"
        ></textarea>
        <div className="btn btn-primary my-4 mx-1" onClick={handleClick}>Convert to uppercase</div>
         <div className="btn btn-primary my-4 mx-1" onClick={handleClickLower}>Convert to lowerCase</div>
          <div className="btn btn-primary my-4 mx-1" onClick={handleCopy}>Copy to clipboard</div>
           <div className="btn btn-primary my-4 mx-1" onClick={handleExtraSpaces}>Remove Extra Spaces</div>
      </div>
    </div>
    <div className="container1">
      <h2>Your Text summary</h2>
      <p>your text has {Text.split(" ").length} words and {Text.length} characters</p>
      <p>{0.008 * Text.split(" ").length} Minutes read</p>
      <h3>Preview</h3>
      <p>{Text}</p>

    </div>
    </>
  );
}
