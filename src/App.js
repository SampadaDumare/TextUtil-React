import './App.css';
// import About from './Components/About';
import Navbar from './Components/Navbar';
import TextForm from './Components/TextForm';
import PropType from 'prop-types';
import Alert from './Components/Alert';
import React, {useState} from 'react';
// import {
//   BrowserRouter as Router,
//   Switch,
//   Route,
//   Link
// } from "react-router-dom";


function App() {
  const [mode, setMode] = useState('light');
  const [alert, setAlert] = useState(null);
  const [pmode, setPmode] = useState("primary")

  const showAlert = (message, type)=>{
    setAlert({
      message : message,
      type : type
    })
    setTimeout(()=> {
      setAlert(null);
    }, 1500)
  }
  
  const togglemode = ()=>{
    if(mode === 'light'){
      setMode('dark');
      document.body.style.backgroundColor = 'rgba(4, 3, 56, 1)';
      document.body.style.color = 'white';
      showAlert("Dark Mode Enabled", "success");
      setPmode("primary");
    }else{
      setMode('light');
      document.body.style.backgroundColor = 'white';
      document.body.style.color = 'black';
      showAlert("Light Mode Enabled", "success");
      setPmode("primary");
    }
  }

  return (
    <>
    {/* <Router> */}
      <Navbar title='TextUtil' aboutText='about' mode={mode} togglemode={togglemode} setPmode={setPmode} pmode={pmode}/>
      <Alert alert={alert}/>
      <div className="container my-3">
        {/* <Switch>
            <Route exact path="/about">  {/* we used "exact" bcos react does partial matching also */}
              {/* <About mode={mode}/>
            </Route>
            <Route exact path="/"> */} 
              <TextForm showAlert={showAlert} heading='Enter the text to analyze below' mode={mode} pmode={pmode}/>
            {/* </Route>
          </Switch> */}
      </div>
    {/* </Router> */}
    </>
  );
}

export default App;

Navbar.propTypes = {
  title : PropType.string.isRequired,
  aboutText : PropType.string
}
Navbar.defaultProps ={
  title : 'Set title here',
  aboutText : 'about text here'
}