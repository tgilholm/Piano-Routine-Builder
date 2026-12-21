//import "./App.css";
import { useEffect, useState } from "react";
import PracticeCard from "./components/PracticeCard";
import PracticeQueue from "./components/PracticeQueue";
import HomeScreen from "./screens/HomeScreen";

const defaultRoutine = [
    {id: 1, name: 'Warmup', seconds: 180, colour: '#d0bfff'},
    {id: 2, name: 'Scales', seconds: 180, colour: '#ffc9c9'},
    {id: 3, name: 'Arpeggios', seconds: 120, colour: '#a5d8ff'},
    {id: 4, name: 'Repertoire', seconds: 600, colour: '#ffec99'},
];

function loadRoutine() {
  try {
    // try and load the routine from local storage
    // if not found, load the default routine above
    const saved = localStorage.getItem('routine');
    return saved ? JSON.parse(saved) : defaultRoutine; // revert to default
  } catch {
    return defaultRoutine;
  }
}

export default function App() {

  const [routine, setRoutine] = useState(loadRoutine); // run on first render
  
  // whenever routine changes, update local storage
  // stored as string, retrieved as json object
  // TODO sync to php backend
  useEffect(() => {
    localStorage.setItem('routine', JSON.stringify(routine));
  }, [routine]);

  function handleEdit(id) {
    console.warn('handleEdit stub function used', id);
  }

  return (
    <HomeScreen
      routine={routine}
      onReorder={setRoutine}
      onEdit={handleEdit}
    />
  );
}
