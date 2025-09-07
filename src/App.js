import './App.css'
import styles from './App.module.css';
import  Hello  from './componet/Hello';  //대문자 시작  
import Welcome from './componet/Welcome';
import State from './componet/State'; 
import Props from './componet/Props'; 


function App() {

  return ( <div className="App">
    <h1>State</h1>
    <Welcome />
    {/*<hello /> */}  {/*1~6챕터*/} 
    
    <Props age = {10}/>  
    </div>
  );
}


export default App;



{/*<h1>State</h1>
    <Welcome />
    {/*<hello /> 
    
    <Props age = {10}/>  
    </div>*/}  {/*7챕터*/}