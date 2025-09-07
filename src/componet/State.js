import { useState } from "react";
import World from "./World";

const State = () => {
//    let name = 'mike' //단순한 변수,  바뀌어도 react가 인지하지 못함
    const [name, setName] = useState('Mike'); //useState : react가 인지함 
    //name : state변수, setName : state변수 바꾸는 함수, useState('Mike') : state변수 초기값
    //setName('Jane') : name을 jane으로 바꿔라,그리고 렌더링 다시해라

function changeName() {
    //name = name === 'mike' ? 'jane' : 'mike';
    //document.getElementById('name').innerText = name;
    setName(name === 'mike' ? 'jane' : 'mike'); //state변수 바꾸는 함수
}
   return ( <div>
    <h1>hello</h1>  {/*지금은 객체 생성 즉, javascript, JSX가 아님!*/}
    <World />
    <h2 id = "name">{name}</h2>
    <button  onClick={changeName}>changeName </button>
    </div>
   );
}

export default State;