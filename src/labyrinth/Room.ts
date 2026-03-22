export enum Direction {
    N = 0,
    E = 1,
    S = 2,
    W = 3
};

export class Room {
    public visited = false;
    public used = false;
    public marked = false;

    constructor(
        public readonly x: number,
        public readonly y: number,
        public readonly isStart: boolean,
        public readonly isEnd: boolean) {
    }
}