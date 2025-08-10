"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Rectangle {
    width;
    height;
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    gets() {
        return this.width * this.height;
    }
    getP() {
        return 2 * (this.width + this.height);
    }
    prinInfo() {
        console.log(`Width: ${this.width}`);
        console.log(`Height: ${this.height}`);
        console.log(`Area: ${this.gets()}`);
        console.log(`Perimeter: ${this.getP()}`);
    }
}
const rect = new Rectangle(5, 10);
rect.prinInfo();
//# sourceMappingURL=Ex5.js.map