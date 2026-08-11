// import React from 'react'
import { useState } from "react";
const App = () => {
  let [num, setNum] = useState({ user: "YG", age: 22 });
  let [title,setTitle] = useState(""); 

  const change_name = () => {
    // const new_num = { ...num }; // creates a deep copy of num object
    // new_num.user = "Yash";
    // setNum(new_num);

    setNum((prev) => ({ ...prev, user: "Yash" })); // shorthand version to update num
  };

  const submit_form = (e) => {
    e.preventDefault();
    console.log('form Submitted') 
    setTitle(" ")
  };
  return (
    <div>
      <form onSubmit={(e) => submit_form(e)}>
        <input
          type="text"
          placeholder="Name"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />
        <button type="submit">Submit</button>
      </form>
      <h1>
        Hello {num.user} , your age is: {num.age}, and you are a developer!!
      </h1>
      <button onClick={change_name}>Click To change Name</button>
    </div>
  );
};

export default App;
