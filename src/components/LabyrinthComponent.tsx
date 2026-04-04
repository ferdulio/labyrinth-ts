"use no memo"
import { type ReactNode } from "react";
import "./LabyrinthComponent.css";
import RoomRow from "./RoomRow";
import type LabyrinthRender from "../labyrinth/LabyrinthRender";

interface Params {
    labyrinthRender: LabyrinthRender;
}

function LabyrinthComponent({labyrinthRender}: Params) {
    function generateRows(): ReactNode[] {
        return labyrinthRender.rows.map((roomRow, i) => (
            <RoomRow styles={roomRow} key={`roow-(${i})`}/>
        ))
    }

    return (
        <div className="labyrinth">
            {generateRows()}
        </div>
    )
}

export default LabyrinthComponent;