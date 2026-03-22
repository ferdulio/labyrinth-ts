export default class CollectionNode<T> {
    private _value: T;
    public next: CollectionNode<T> | null = null;
    public previous: CollectionNode<T> | null = null;

    constructor(value: T) {
        this._value = value;
    }

    public get value(): T {
        return this._value;
    }
}