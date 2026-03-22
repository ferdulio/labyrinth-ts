import type { ILabyrinthGenerator } from "./ILabyrinthGenerator";
import type { Labyrinth } from "./Labyrinth";
import Rnd from "./Rnd";
import type { Room } from "./Room";

export default class LoopErasedRandomWalkGenerator implements ILabyrinthGenerator {
    public static readonly MaxFirstWalkLength = 25;
    private _labyrinth?: Labyrinth;
    private _availableRooms?: Room[];
    private _currentWalk?: Room[];
    private _firstDestination?: Room;

    public isInitialized: boolean = false;
    public hasFinished: boolean = false;

    initialize(labyrinth: Labyrinth): void {
        this._labyrinth = labyrinth;

        this._availableRooms = [];
        for (const roomRow of this._labyrinth.rooms) {
            for (const room of roomRow) {
                this._availableRooms.push(room);
            }
        }

        if (this._availableRooms.length != this._labyrinth.width * this._labyrinth.height) {
            throw new Error("I fucked up...");
        }

        // we start the algorith by looking for a path between 2 random points
        const firstRoom = Rnd.chooseItem(this._availableRooms, false);
        do {
            this._firstDestination = Rnd.chooseItem(this._availableRooms, false);
        } while (this._firstDestination == firstRoom);

        this._firstDestination.marked = true;
        this._currentWalk = [firstRoom];
        this.isInitialized = true;
    }

    iteration(): boolean {
        if (!this.isInitialized || this.hasFinished || !this._currentWalk || !this._labyrinth || !this._availableRooms) {
            return false;
        }

        const currentRoom = this._currentWalk[this._currentWalk?.length - 1];
        
        // we are randomly walking, so let's choose a random room from the current one
        const neighbors = this._labyrinth.getNeighbors(currentRoom.x, currentRoom.y);
        let nextRoom: Room 
        do {
            nextRoom = Rnd.chooseItem(neighbors);
        } while (nextRoom == currentRoom);

        if (
            nextRoom.visited || 
            nextRoom == this._firstDestination || 
            (this._firstDestination && this._currentWalk.length > LoopErasedRandomWalkGenerator.MaxFirstWalkLength)) {
            // if this room has already been visited in another walk, we'll finish this one
            // in the case of the first walk, we'll end if we found our destination
            this._currentWalk.push(nextRoom);
            this.finishWalk();
        } else if (this._currentWalk.includes(nextRoom)) {
            // if we found a loop, we'll erase it
            this.eraseLoop(nextRoom);
        } else {
            // otherwise, we'll add the room to our walk
            this._currentWalk.push(nextRoom);
            nextRoom.marked = true;
        }

        if (this._availableRooms.length == 0) {
            this.hasFinished = true;
        }

        return this.hasFinished;
    }

    eraseLoop(fromRoom: Room) {
        const index = this._currentWalk!.findIndex((room) => room == fromRoom);
        const erasedRooms = this._currentWalk!.splice(index + 1, this._currentWalk!.length - (index + 1));

        for (const room of erasedRooms) {
            room.marked = false;
        }
    }

    private finishWalk() {
        let previousRoom: Room | undefined  = undefined;
        for (const room of this._currentWalk!) {
            // set the right state in the labyrinth
            room.marked = false
            room.visited = true

            // remove the wall with the previous room
            if (previousRoom) {
                this._labyrinth?.removeWall(previousRoom, room);
            }
            previousRoom = room;

            // remove the room from the avaliable ones
            const index = this._availableRooms!.indexOf(room);
            if (index >= 0) {
                this._availableRooms?.splice(index, 1);
            }
        }

        // start a new walk if possible
        if (this._availableRooms!.length > 0) {
            const newWalkStart = Rnd.chooseItem(this._availableRooms!, false);
            this._currentWalk = [newWalkStart];
        }

        // in case this is the first walk, we remove the firstDestination
        if (this._firstDestination) {
            this._firstDestination.marked = false;
            this._firstDestination = undefined;
        }
    }
    
}