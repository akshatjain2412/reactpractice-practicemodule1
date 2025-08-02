import "./App.css";
import NavBar from "./components/navbar";
import Flashcards from "./components/flashcards";
import Warning from "./components/warning";
import Cards from "./components/cards";
function App() {
  return (
    <>
    <div className="bg-dark">
      
      <NavBar></NavBar>
    
      <Warning></Warning>
      
      <Flashcards></Flashcards>

      <Cards></Cards>
      </div>
    </>
  );
}

export default App;
