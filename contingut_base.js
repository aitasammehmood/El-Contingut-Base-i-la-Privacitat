class multimedia {
    constructor(self, title, duration) {
        self.title = title;
        self.duration = duration;
        self._view = 0;
    }

    play() {
         console.log ("Reproduint...");
         self._view = 1;
    }

    getviews() {
        return self._view;
    }

    calcularCostServer() {
        return self.duration * 0.01;
    }
}