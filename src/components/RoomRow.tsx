import { memo } from 'react';
import './RoomRow.scss'

interface Params {
    styles: string[]
}

const RoomRow = memo(function RoomRow({styles}: Params) {
    return (
        <div className="labyrinth-row">
            {
                styles.map((style, i) => (
                    
                    <div className={`room-cell ${style}`} key={`room-(${i})`}></div>
                ))
            }
        </div>
    )
}, (p, n) => !p.styles.some((pv, i) => pv != n.styles[i]))

export default RoomRow;