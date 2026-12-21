import "./PracticeCard.css";
import handleIcon from "../assets/handle.svg";
import {formatTime} from "../utils/time";

// item object must contain
// item.id
// item.colour: in css property notation
// item.name: the readable name of the item
// item.time: the time allocation in seconds, to be formatted with formatTime

export default function PracticeCard({ item, onEdit, handleProperties }) {
  return (
    <div className="practice-card" style={{ '--card-colour': item.colour }}>
      <div className="practice-card-info">
        <span className="practice-card-name">{item.name}</span>
        <span className="practice-card-time">{formatTime(item.seconds)}</span>
      </div>

      <button className="practice-card-edit" onClick={() => onEdit(item.id)}>
        Edit
      </button>

      <button
        className="practice-card-handle"
        aria-label={`Reorder ${item.name}`}
        {...handleProperties} // external properties
      >
        <img src={handleIcon} width="24" height="24" draggable={false}></img>
      </button>
    </div>
  );
}
