export class GameStore {
    selectedObject = $state<any>(null);

    select(obj: any) {
        this.selectedObject = obj;
    }

    clear() {
        this.selectedObject = null;
    }
}

export const gameStore = new GameStore();
