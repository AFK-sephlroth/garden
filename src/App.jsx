import { varData } from "./data.js";
import Dashboard from "./Dashboard.jsx"
import PlotList from "./PlotList.jsx";

function App() {
  return (
    <>
  <Dashboard varData={varData} />
  <PlotList varData={varData} />
    </>
);
}

export default App;