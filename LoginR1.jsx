import React, { useReducer } from "react";

const reducer = (state, action) => {
  switch (action.type) {
    case "LOGIN":
      return { ...state, isLoggedIn: true, user: action.payload };
    case "LOGOUT":
      return { ...state, isLoggedIn: false, user: "" };
    default:
      return state;
  }
};

function UserLogin() {
  const [state, dispatch] = useReducer(reducer, {
    isLoggedIn: false,
    user: ""
  });

  return (
    <>
      {state.isLoggedIn ? (
        <div>
          <p>Welcome, {state.user}</p>
          <button onClick={() => dispatch({ type: "LOGOUT" })}>Logout</button>
        </div>
      ) : (
        <div>
          <p>Please login</p>
          <button onClick={() => dispatch({ type: "LOGIN", payload: "Gopal" })}>
            Login
          </button>
        </div>
      )}
    </>
  );
}

export default UserLogin;
