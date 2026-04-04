import Stack from "../data/Stack";
import type { IIterativeAlgorithm } from "./IIterativeAlgorithm";
import type { Labyrinth } from "./Labyrinth";
import Rnd from "./Rnd";
import { type Room } from "./Room";

export default class IterativeGenerator implements IIterativeAlgorithm {
    private _exporingStack?: Stack<Room> = undefined;
    private _labyrinth?: Labyrinth;
    
    public hasFinished: boolean = false;
    public isInitialized: boolean = false;

    algorithmName: string = "Iterative Maze Generator";

    constructor() {
    }

    initialize(labyrinth: Labyrinth): void {
        if (this.isInitialized) {
            return;
        }

        this._labyrinth = labyrinth;

        // add a first node to the stack
        this._exporingStack = new Stack<Room>();
        const firstRoom: Room = this._labyrinth.rooms[Rnd.nextInt(this._labyrinth.height)][Rnd.nextInt(this._labyrinth.width)]
        firstRoom.visited = true;
        this._exporingStack.push(firstRoom);

        this.isInitialized = true;
    }

    iteration(): boolean {
        // we are done and there's nothing else to do
        // the stack exists but it's empty
        if (this._labyrinth == undefined || this._exporingStack == undefined || this.hasFinished) {
            return false;
        }

        // pop a room that has available neighbours
        let room: Room = this._exporingStack.pop();
        let neighborRooms: Room[] = this._labyrinth.getUnvisitedNeighbors(room.x, room.y);
        while (neighborRooms.length == 0 && !this._exporingStack.empty) {
            room = this._exporingStack.pop();
            neighborRooms = this._labyrinth.getUnvisitedNeighbors(room.x, room.y);
        }

        // if we didn't find any suitable rooms, we are finished
        if (this._exporingStack.empty && neighborRooms.length == 0) {
            this.hasFinished = true;
            return false;
        }

        // push again the room
        this._exporingStack.push(room);

        // push the next room and mark it as visited
        const nextRoom: Room = Rnd.chooseItem(neighborRooms);
        nextRoom.visited = true;
        this._exporingStack.push(nextRoom);

        // remove the wall with the next room
        this._labyrinth.removeWall(room, nextRoom);

        return true;
    }
}