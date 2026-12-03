import NavBar from "../Components/NavBar";
import './log.css';
function Log() {
  return (
   <div >
       <NavBar />
      <div className="log-page">


      <div className="log-form">
        <input type="text" placeholder="Username" />
      <input type="password" placeholder="Password" />
       <button>login</button> 
        </div>      
      
     


      </div>
   
    </div>
  
   
  );
}

export default Log;