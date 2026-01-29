import { useState } from "react";

// 1. Create a React app and display “Hello React”
export function HelloReact() {
  return <h1>Hello React</h1>;
}

// 2. Create a functional component and show a message
export function FuncMessage() {
  return <p>This is a functional component message.</p>;
}

// 3. Display your name inside a component
export function DisplayName() {
  const name = "Sheeba";
  return <p>My name is {name}</p>;
}

// 4. Display today’s date using JSX
export function TodayDate() {
  const today = new Date().toLocaleDateString();
  return <p>Today's date: {today}</p>;
}

// 5. Create a button and show text below it
export function ButtonText() {
  return (
    <div>
      <button>Click Me</button>
      <p>Hello below the button!</p>
    </div>
  );
}

// 6. Change text on button click
export function ChangeButtonText() {
  const [text,setText] = useState("Before Click");
  return <button onClick={()=>setText("After Click")}>{text}</button>;
}

// 7. Show and hide text using a button
export function ShowHideText() {
  const [show,setShow] = useState(true);
  return (
    <div>
      <button onClick={()=>setShow(s=>!s)}>Toggle</button>
      {show && <p>This text can be hidden</p>}
    </div>
  );
}

// 8. Display a number using useState
export function NumberState() {
  const [num] = useState(10);
  return <p>Number: {num}</p>;
}

// 9. Increase a number when button is clicked
export function IncreaseNumber() {
  const [num,setNum] = useState(0);
  return <div><p>{num}</p><button onClick={()=>setNum(n=>n+1)}>Increase</button></div>;
}

// 10. Decrease a number using another button
export function DecreaseNumber() {
  const [num,setNum] = useState(0);
  return <div><p>{num}</p><button onClick={()=>setNum(n=>n-1)}>Decrease</button></div>;
}

// 11. Reset the number to zero
export function ResetNumber() {
  const [num,setNum] = useState(5);
  return <div><p>{num}</p><button onClick={()=>setNum(0)}>Reset</button></div>;
}

// 12. Display an input field
export function InputField() {
  return <input placeholder="Enter something" />;
}

// 13. Show entered input value on screen
export function ShowInput() {
  const [value,setValue] = useState("");
  return <div><input value={value} onChange={e=>setValue(e.target.value)} /><p>{value}</p></div>;
}

// 14. Clear input value using a button
export function ClearInput() {
  const [value,setValue] = useState("");
  return <div><input value={value} onChange={e=>setValue(e.target.value)} /><button onClick={()=>setValue("")}>Clear</button></div>;
}

// 15. Convert input text to uppercase
export function UppercaseInput() {
  const [value,setValue] = useState("");
  return <div><input value={value} onChange={e=>setValue(e.target.value.toUpperCase())} /></div>;
}

// 16. Convert input text to lowercase
export function LowercaseInput() {
  const [value,setValue] = useState("");
  return <div><input value={value} onChange={e=>setValue(e.target.value.toLowerCase())} /></div>;
}

// 17. Display a list of fruits using an array
export function FruitList() {
  const fruits = ["Apple","Banana","Orange"];
  return <ul>{fruits.map(f=> <li key={f}>{f}</li>)}</ul>;
}

// 18. Display list items using map()
export function MapList() {
  const items = ["Item1","Item2","Item3"];
  return <ul>{items.map((i,index)=> <li key={index}>{i}</li>)}</ul>;
}

// 19. Show index number with list items
export function IndexList() {
  const items = ["A","B","C"];
  return <ul>{items.map((i,index)=> <li key={index}>{index}: {i}</li>)}</ul>;
}

// 20. Conditionally show a message using state
export function ConditionalMessage() {
  const [show,setShow] = useState(true);
  return <div>{show ? <p>Visible</p> : <p>Hidden</p>}</div>;
}

// 21. Change background color on button click
export function ChangeBG() {
  const [bg,setBg] = useState("white");
  return <div style={{background:bg,padding:"10px"}}><button onClick={()=>setBg("lightblue")}>Change BG</button></div>;
}

// 22. Disable a button using state
export function DisableButton() {
  const [disabled,setDisabled] = useState(true);
  return <button disabled={disabled}>Disabled</button>;
}

// 23. Enable button again using another button
export function EnableButton() {
  const [disabled,setDisabled] = useState(true);
  return <div><button disabled={disabled}>Target Button</button><button onClick={()=>setDisabled(false)}>Enable</button></div>;
}

// 24. Display an image in React
import downloadImg from './assets/download.jpg';
export function DisplayImage() {
  return <img src={downloadImg} alt="placeholder" />;
}

// 25. Show or hide image using button
import downloadImg2 from './assets/download (1).jpg';
export function ToggleImage() {
  const [show,setShow] = useState(true);
  return <div><button onClick={()=>setShow(s=>!s)}>Toggle Image</button>{show && <img src={downloadImg2} alt="placeholder"/>}</div>;
}

// 26. Create a simple login form (no validation)
export function LoginForm() {
  const [username,setUsername] = useState("");
  return <div><input placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} /><button>Submit</button></div>;
}

// 27. Display username after submit
export function ShowUsername() {
  const [username,setUsername] = useState("");
  const [submitted,setSubmitted] = useState("");
  return <div>
    <input value={username} onChange={e=>setUsername(e.target.value)} placeholder="Username"/>
    <button onClick={()=>setSubmitted(username)}>Submit</button>
    <p>{submitted}</p>
  </div>;
}

// 28. Create two components and render both
export function ComponentA() { return <p>Component A</p>; }
export function ComponentB() { return <p>Component B</p>; }
export function TwoComponents() { return <div><ComponentA /><ComponentB /></div>; }

// 29. Pass a simple prop to a component
export function PropPass() { return <ChildProp msg="Hello from parent" />; }
export function ChildProp({msg}) { return <p>{msg}</p>; }

// 30. Display props value inside child component
export function PropDisplay() { return <ChildDisplay name="Sheeba" />; }
export function ChildDisplay({name}) { return <p>Name: {name}</p>; }

// 31. Change text color using inline style
export function InlineStyleText() { return <p style={{color:"red"}}>Red Text</p>; }

// 32. Apply a CSS class to a component
export function CSSClassText() { return <p className="highlight">Highlighted Text</p>; }

// 33. Create a counter using a single button
export function CounterButton() {
  const [count,setCount] = useState(0);
  return <button onClick={()=>setCount(c=>c+1)}>Count: {count}</button>;
}

// 34. Display “Even” or “Odd” based on number
export function EvenOdd() {
  const [num,setNum] = useState(0);
  return <div><p>{num} is {num%2===0?"Even":"Odd"}</p><button onClick={()=>setNum(n=>n+1)}>Increment</button></div>;
}

// 35. Toggle between two texts
export function ToggleText() {
  const [text,setText] = useState("Hello");
  return <button onClick={()=>setText(t=>t==="Hello"?"World":"Hello")}>{text}</button>;
}

// 36. Create a checkbox and display checked status
export function CheckboxStatus() {
  const [checked,setChecked] = useState(false);
  return <div><input type="checkbox" checked={checked} onChange={e=>setChecked(e.target.checked)}/> Checked: {checked.toString()}</div>;
}

// 37. Show message when checkbox is checked
export function CheckboxMessage() {
  const [checked,setChecked] = useState(false);
  return <div><input type="checkbox" checked={checked} onChange={e=>setChecked(e.target.checked)}/>{checked && <p>Checked!</p>}</div>;
}

// 38. Create a dropdown and display selected value
export function DropdownValue() {
  const [val,setVal] = useState("Apple");
  return (
<>
  <select value={val} onChange={e=>setVal(e.target.value)}><option>Apple</option><option>Banana</option></select><p>Selected: {val}</p>
  </>
);

}

// 39. Change heading text using button
export function ChangeHeading() {
  const [text,setText] = useState("Heading");
  return <div><h2>{text}</h2><button onClick={()=>setText("New Heading")}>Change</button></div>;
}

// 40. Show different messages using ternary operator
export function TernaryMessage() {
  const [loggedIn,setLoggedIn] = useState(false);
  return <p>{loggedIn ? "Welcome User" : "Please Login"}</p>;
}

// 41. Create a simple greeting component
export function Greeting() { return <h3>Hello User!</h3>; }

// 42. Render component conditionally
export function ConditionalRender() { const [show,setShow] = useState(true); return <div>{show && <p>Visible!</p>}</div>; }

// 43. Display multiple buttons in a component
export function MultipleButtons() { return <div><button>A</button><button>B</button><button>C</button></div>; }

// 44. Add click event to multiple buttons
export function ClickEvents() { return <div><button onClick={()=>alert("A clicked")}>A</button><button onClick={()=>alert("B clicked")}>B</button></div>; }

// 45. Display total number of clicks
export function TotalClicks() {
  const [count,setCount] = useState(0);
  return <button onClick={()=>setCount(c=>c+1)}>Total Clicks: {count}</button>;
}

// 46. Create a simple footer component
export function Footer() { return <footer>Footer content</footer>; }

// 47. Create a header component
export function Header() { return <header>Header content</header>; }

// 48. Reuse a component multiple times
export function ReuseComponent() { return <div><Card /><Card /><Card /></div>; }
export function Card() { return <div className="box">Reusable Card</div>; }

// 49. Create a simple card layout
export function CardLayout() { return <div className="box"><h4>Card Title</h4><p>Card Content</p></div>; }

// 50. Combine input, button, and output in one component
export function InputButtonOutput() {
  const [text,setText] = useState("");
  return <div><input value={text} onChange={e=>setText(e.target.value)} /><button>Submit</button><p>{text}</p></div>;
}