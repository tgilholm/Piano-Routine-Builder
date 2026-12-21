import PracticeQueue from "../components/PracticeQueue";
import { formatTime, getRoutineTotalTime } from "../utils/time";
import './HomeScreen.css';


export default function HomeScreen({routine, onReorder, onEdit}) {
    return(
        <div className="home">
            <header className="home-header">
                <h1>Routine Builder</h1>
                {/* account button */}
            </header>

            <p className="home-total">Total Time: {formatTime(getRoutineTotalTime(routine))}</p>

            {/* scrollable queue */}
            <main className="home-scroll">
                <PracticeQueue items={routine} onReorder={onReorder} onEdit={onEdit}/>
                {/* add block card */}
            </main>

            <footer className="home-footer">
                <button className="start-btn">Start</button>
            </footer>
        </div>
    );
}