import "./RoomCell.scss";

interface Params {
    style: string
}

function RoomCell({style}: Params) {
    return (
        <div className={style}>
        </div>
    )
}

export default RoomCell;