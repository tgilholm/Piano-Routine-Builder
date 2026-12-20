import "./PracticeCard.css";
import handleIcon from '../assets/handle.svg';

export default function PracticeCard() {
  return (
    // elements inside practice block
    <div className="practice-card">
      <div className="practice-card-info">
        <span className="practice-card-name">Scales</span>
        <span className="practice-card-time">03:00</span>
      </div>

      <button className="practice-card-handle">
        <img src={handleIcon} width="24" height="24"></img>
      </button>
    </div>
  );
}
