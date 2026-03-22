"use no memo"
import { type ReactNode } from "react";
import RoomCell from "./RoomCell";
import "./LabyrinthComponent.css";
import type { Labyrinth } from "../labyrinth/Labyrinth";
import type { Room } from "../labyrinth/Room";

interface Params {
    labyrinth: Labyrinth;
}

function LabyrinthComponent({labyrinth}: Params) {
    function generateCells(rooms: Room[]): ReactNode[] {
        return rooms.map((room) => (
            <RoomCell style={labyrinth.getCssStyles(room.x, room.y)} key={`room-(${room.x},${room.y})`}/>
        ))
    }

    function generateRows(): ReactNode[] {
        return labyrinth.rooms.map((roomRow, i) => (
            <div className="labyrinth-row" key={`row-${i}`}>
                {generateCells(roomRow)}
            </div>
        ))
    }

    return (
        <div className="labyrinth">
            {generateRows()}
        </div>
    )
}

export default LabyrinthComponent;