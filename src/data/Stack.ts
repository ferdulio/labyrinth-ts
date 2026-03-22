import CollectionNode from "./CollectionNode";

export default class Stack<T> {
    private _first: CollectionNode<T> | null;

    constructor() {
        this._first = null;
    }

    push(value: T) {
        const newFirst = new CollectionNode<T>(value);

        if (this._first != null) {
            newFirst.next = this._first;
            this._first.previous = newFirst;
        }

        this._first = newFirst;
    }

    pop(): T {
        if (this._first == null) {
            throw new Error("Collection was empty");
        }
        const result = this._first.value;
        
        this._first = this._first.next;
        if (this._first != null) {
            this._first.previous = null;
        }

        return result;
    }

    get empty(): boolean {
        return this._first == null;
    }
}
