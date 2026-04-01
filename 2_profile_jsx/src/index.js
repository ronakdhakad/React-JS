import React from 'react';
import {createRoot} from 'react-dom/client';
// class MyComponent extends React.Component{
//     render(){
//         return (<div>
//                 <h2>"This is My Table..."</h2>
//             </div>
//         );
//     }
// }

// createRoot(document.getElementById("root")).render(<MyComponent/>);

function MyComponent(){
        return(<div>
                <div><h2>"This is My Table..."</h2></div>
                {/* <img src="https://unsplash.com/photos/a-bunch-of-balloons-that-are-shaped-like-email-7NT4EDSI5Ok"/> */}
                </div>
            );

}

createRoot(document.getElementById("root").render(<MyComponent/>));