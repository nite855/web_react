import { useState } from "react";
import World from "./World";
import UserName from "./UserName";

const State = (props) => {
    const [name, setName] = useState('Mike'); 
    const [age, setAge] = useState(props.age);

function changeName() {
    setName(name === 'mike' ? 'jane' : 'mike'); 
    setAge(age+1);}

   return ( <div>
    <h1>hello</h1>  
    <World />
    <h2 id = "name">{name}({age})</h2>
    <UserName name={name}/>  {/*props로 name 전달*/}
    <button  onClick={changeName}>changeName </button>
    </div>
   );
}

export default State;