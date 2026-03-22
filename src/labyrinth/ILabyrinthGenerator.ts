import type { Labyrinth } from "./Labyrinth";

export interface ILabyrinthGenerator {
    isInitialized: boolean;
    hasFinished: boolean;

    initialize(labyrinth: Labyrinth): void;
    iteration(): boolean;

}