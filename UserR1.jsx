import { useReducer } from "react";

let reducer=(state, action)=>{
switch(action.t)
{
    case "BOOK": return {tc:state.tc-1};
    case "CANCEL":return {tc:state.tc+1};
    case "default": return state.tc;
}
}
function UserR1()
{
    const[state, dis]=useReducer(reducer,{tc:100})
return(
    <div>
    <p>{state.tc}</p>
    <button onClick={()=>dis({t:"BOOK"})}>BOOK</button>
    <button onClick={()=>dis({type:"CANCEL"})}>CANCEL</button>
    </div>
)

}
export default UserR1;


