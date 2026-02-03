class multimedia {
    constructor(title, duration) {
        this.title = title;
        this.duration = duration;
        this._view = 0;
    }

    play() {
         console.log ("Reproduint...");
         this._view = 1;
    }

    getviews() {
        return this._view;
    }

    calcularCostServer() {
        return this.duration * 0.01;
    }
}