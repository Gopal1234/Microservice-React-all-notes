function PropChild1({ sendDataToParent }) {
  return <button onClick={() => sendDataToParent("Hello!")}>Send</button>;
}
export default PropChild1;