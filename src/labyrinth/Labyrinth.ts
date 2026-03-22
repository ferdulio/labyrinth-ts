import { Direction, Room } from "./Room";

export class Labyrinth {
    public rooms: Room[][];

    // true is the cell in that position has a wall to the east
    public hWalls: boolean[][];

    // true is the cell in that position has a wall to the south
    public vWalls: boolean[][];

    constructor(
        public width: number,
        public height: number
    ) {
        this.rooms = Array(height);
        this.hWalls = Array(height);
        this.vWalls = Array(height);
        for (let i = 0; i < height; i++) {
            this.rooms[i] = Array(width);
            this.hWalls[i] = Array(width);
            this.vWalls[i] = Array(width);
            for (let j = 0; j < width; j++) {
                this.hWalls[i][j] = true;
                this.vWalls[i][j] = true;
                this.rooms[i][j] = new Room(
                    j, i,
                    i == j && i == 0, i == height - 1 && j == width - 1);
            }
        }
    }

    canGo(x: number, y: number, direction: Direction, ignoreWalls: boolean): boolean {
        switch (direction) {
            case Direction.N:
                return y > 0 && (ignoreWalls || !this.hWalls[y - 1][x]);
            case Direction.E:
                return x < (this.width - 1) && (ignoreWalls || !this.vWalls[y][x]);
            case Direction.S:
                return y < (this.height - 1) && (ignoreWalls || !this.hWalls[y][x]);
            case Direction.W:
                return x > 0 && (ignoreWalls || !this.vWalls[y][x - 1]);
        }
    }

    getUnvisitedNeighbors(x: number, y: number): Room[] {
        const res = [];
        if (this.canGo(x, y, Direction.N, true) && !this.rooms[y - 1][x].visited) {
            res.push(this.rooms[y - 1][x])
        }

        if (this.canGo(x, y, Direction.E, true) && !this.rooms[y][x + 1].visited) {
            res.push(this.rooms[y][x + 1])
        }

        if (this.canGo(x, y, Direction.S, true) && !this.rooms[y + 1][x].visited) {
            res.push(this.rooms[y + 1][x])
        }

        if (this.canGo(x, y, Direction.W, true) && !this.rooms[y][x - 1].visited) {
            res.push(this.rooms[y][x - 1])
        }

        return res;
    }

    getNeighbors(x: number, y: number): Room[] {
        const res = [];
        if (this.canGo(x, y, Direction.N, true)) {
            res.push(this.rooms[y - 1][x])
        }

        if (this.canGo(x, y, Direction.E, true)) {
            res.push(this.rooms[y][x + 1])
        }

        if (this.canGo(x, y, Direction.S, true)) {
            res.push(this.rooms[y + 1][x])
        }

        if (this.canGo(x, y, Direction.W, true)) {
            res.push(this.rooms[y][x - 1])
        }

        return res;
    }


    isVisited(x: number, y: number, direction?: Direction | undefined): boolean {
        if (direction == undefined) {
            return this.rooms[y][x].visited;
        }

        if (!this.canGo(x, y, direction, true)) {
            throw new Error(`Out of bounds (${x}, ${y}),(${direction})`);
        }

        switch (direction) {
            case Direction.N:
                return this.rooms[y - 1][x].visited;
            case Direction.E:
                return this.rooms[y][x + 1].visited;
            case Direction.S:
                return this.rooms[y + 1][x].visited;
            case Direction.W:
                return this.rooms[y][x - 1].visited;
        }
    }

    getCssStyles(x: number, y: number): string {
        let cssClasses = "room-cell"

        if (!this.canGo(x, y, Direction.N, false)) {
            cssClasses += " n-blocked"
        }
        if (!this.canGo(x, y, Direction.W, false)) {
            cssClasses += " w-blocked"
        }
        if (!this.canGo(x, y, Direction.S, false)) {
            cssClasses += " s-blocked"
        }
        if (!this.canGo(x, y, Direction.E, false)) {
            cssClasses += " e-blocked"
        }

        const room = this.rooms[y][x];
        if (room.used) {
            cssClasses += " used"
        }
        if (room.visited) {
            cssClasses += " visited"
        }
        if (room.marked) {
            cssClasses += " marked"
        }

        if (room.isStart) {
            cssClasses += " start";
        }
        if (room.isEnd) {
            cssClasses += " end";
        }

        return cssClasses;
    }

    removeWall(a: Room, b: Room) {
        // apparent horizontal move
        if (a.y == b.y) {
            if (a.x == b.x - 1) {
                this.vWalls[a.y][a.x] = false;
            } else if (a.x - 1 == b.x) {
                this.vWalls[b.y][b.x] = false;
            }
        }

        if (a.x == b.x) {
            if (a.y == b.y - 1) {
                this.hWalls[a.y][a.x] = false;
            } else if (a.y - 1 == b.y) {
                this.hWalls[b.y][b.x] = false;
            }
        }
    }
}

