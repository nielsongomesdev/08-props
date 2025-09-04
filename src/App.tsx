import Dashboard from "./components/Dashboard";
import "./App.css";

function App() {
  return (
    <>
    
    <Dashboard username="Nielson" />
    <Dashboard username={null} />
    </>
  );
}

export default App;
