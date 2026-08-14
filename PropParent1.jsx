import PropChild1 from PropChild1

function PropParent1() {
  const handleData = (data) => console.log(data);
  return <PropChild1 sendDataToParent={handleData} />;
}

export default PropParent1;
