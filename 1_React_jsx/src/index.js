import react from 'react';
import {createRoot} from 'react-dom/client';

function MyComponent1(){
    return (
        <>
        <div style={{backgroundColor:"crimson",fontSize:"20px"}}>Hellow World ...</div>
        </>
    )
}
createRoot(document.getElementById("root1")).render(<MyComponent1/>);
var style={backgroundColor:"purple",fontSize:"20px"};

class MyComponent extends react.Component{
    render(){
        return (
            <>
            <div style={style}>Hellow world 2</div>
            </>
        );
    }
}

createRoot(document.getElementById("root")).render(<MyComponent/>);