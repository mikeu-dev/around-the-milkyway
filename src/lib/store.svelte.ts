export class GameStore {
    selectedObject = $state<any>(null);
    viewMode = $state<'STANDARD' | 'THERMAL' | 'DEBUG'>('STANDARD');

    select(obj: any) {
        this.selectedObject = obj;
    }

    setViewMode(mode: 'STANDARD' | 'THERMAL' | 'DEBUG') {
        this.viewMode = mode;
    }

    clear() {
        this.selectedObject = null;
    }
}

export const gameStore = new GameStore();
