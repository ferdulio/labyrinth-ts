export default class Rnd {
    static nextInt(limit: number) {
        return Math.floor(Math.random()*limit);
    }

    static chooseItem<T>(items: T[], removeItem: boolean = true): T {
        const i = Rnd.nextInt(items.length);

        if (removeItem) {
            return items.splice(i, 1)[0];
        }

        return items[i];
    }
}