import World from "./World";
import styles from "./Hello.module.css";
const hello = () => {
   function showName() {
      alert('react');
   }

   return ( <div>
    <h1>hello</h1>;  //지금은 객체 생성 즉, javascript, JSX가 아님!
   <World />
   <button onClick={showName}>Show name</button>
   <button onClick= {function() {
      alert(20);
   }}>Show age
   </button>
   <input type="text" onChange={function(e) {
      console.log(e.target.value);
   }} />
   </div>
   );
}

export default hello;