export interface SelectedObject {
	name: string;
	type: string;
	velocity: string;
	diameter: string;
	distance?: string;
}

export class GameStore {
	selectedObject = $state<SelectedObject | null>(null);
	viewMode = $state<'STANDARD' | 'THERMAL' | 'DEBUG'>('STANDARD');

	select(obj: SelectedObject) {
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
