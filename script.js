import React from 'react'
import ReactDOM from 'react-dom/client'
import Header from './compontes/Header';
import Body from './compontes/Body';

const App = ()=>{
  return (
    <div className="App">
     <Header />
     <Body />
    </div>
  )
};

let root =ReactDOM.createRoot(document.querySelector(".root"));
root.render(<App />)
