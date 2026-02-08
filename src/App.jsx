import  { useState } from "react";
import Table from "./components/Table";
import { initialData } from "./data";

function App() {
  const [rows, setRows] = useState(initialData);

  return (
      <Table rows={rows} setRows={setRows} />
  );
}

export default App;
