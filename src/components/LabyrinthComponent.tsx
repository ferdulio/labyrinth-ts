"use no memo"
import { type ReactNode } from "react";
import "./LabyrinthComponent.css";
import type { Labyrinth } from "../labyrinth/Labyrinth";
import RoomRow from "./RoomRow";

interface Params {
    labyrinth: Labyrinth;
}

function LabyrinthComponent({labyrinth}: Params) {
    function generateRows(): ReactNode[] {
        return labyrinth.rooms.map((roomRow, i) => (
            <RoomRow styles={roomRow.map(room => labyrinth.getCssStyles(room.x, room.y))} key={`roow-(${i})`}/>
        ))
    }

    return (
        <div className="labyrinth">
            {generateRows()}
        </div>
    )
}

export default LabyrinthComponent;