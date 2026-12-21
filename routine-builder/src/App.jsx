//import "./App.css";
import PracticeCard from "./components/PracticeCard";
import PracticeQueue from "./components/PracticeQueue";

const defaultRoutine = [
    {id: 1, name: 'Warmup', seconds: 180, color: '#d0bfff'},
    {id: 2, name: 'Scales', seconds: 180, color: '#ffc9c9'},
    {id: 3, name: 'Arpeggios', seconds: 120, color: '#a5d8ff'},
    {id: 4, name: 'Repertoire', seconds: 600, color: '#ffec99'},
]

export default function App() {
  return (
    <div>
      <h1>Piano Routine Builder</h1>

      <PracticeQueue></PracticeQueue>
    </div>
  );
}
