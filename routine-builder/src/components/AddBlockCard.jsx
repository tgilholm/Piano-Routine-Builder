import "./AddBlockCard.css";
import addIcon from "../assets/add.svg";


export default function AddBlockCard({onClick}) {
    return (
        <div className="add-block-card" aria-label="Add Practice Block" onClick={onClick}>
            <img className="add-block-icon" src={addIcon} width="36" height="36" draggable={false}></img>
        </div>
    )
}