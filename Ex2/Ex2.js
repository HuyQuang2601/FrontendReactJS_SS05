"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Student {
    id;
    age;
    email;
    constructor(id, age, email) {
        this.id = id;
        this.age = age;
        this.email = email;
    }
    print() {
        console.log(`ID: ${this.id}`);
        console.log(`Age: ${this.age}`);
        console.log(`Email: ${this.email}`);
    }
}
const student = new Student(1, 20, "abc@gmail.com");
student.print();
//# sourceMappingURL=Ex2.js.map