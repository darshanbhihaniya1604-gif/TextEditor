import './App.css';
//import About from './components/About';
import Navbar from "./components/Navbar";
import TextForm from "./components/TextForm";
import Alert from "./components/Alert";
import { useState } from 'react';

function App() {

  const[mode,setMode]=useState('light');
  const[green,setGreen]=useState('light');
  const[alert,setAlert]=useState();
  

  const showAlert=(message, type)=>{
    setAlert({
      msg : message,
      type : type
    })
    setTimeout(()=>{
      setAlert(null);
    },1500)
  }

  const toggleMode =()=>{
    if(mode === 'light'){
      setMode('dark');
      document.body.style.backgroundColor = '#042743';
      showAlert("Dark mode Enabled", "success");
    }else{
      setMode('light');
      document.body.style.backgroundColor = 'white';
      showAlert("light mode Enabled", "success");
     }
  }
  
const toggleGreen =()=>{
    if(green === 'light'){
      setGreen('green');
      document.body.style.backgroundColor = '#0ba84a';
      showAlert(" Green mode Enabled", "success");
    }else{
      setGreen('light');
      document.body.style.backgroundColor = 'white';
      showAlert("light mode Enabled", "success");
    }
  }

  return (
    <div className = "App">
    <>
       <Navbar title="TextEditor" Home="HOME" About="ABOUT US" mode={mode} toggleMode={toggleMode} green={green} toggleGreen={toggleGreen}/>
       <Alert alert = {alert}/>
    <div>
       <TextForm heading="Enter text to edit" mode={mode} toggleMode={toggleMode} green={green} toggleGreen={toggleGreen} showAlert={showAlert}/>
     </div>
  {/* <About/> */}
    </>
    </div>
  );
}

export default App;
