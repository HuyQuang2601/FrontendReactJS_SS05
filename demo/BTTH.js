"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Animal {
    name;
    age;
    species;
    constructor(name, age, species) {
        this.name = name;
        this.age = age;
        this.species = species;
    }
    speak() {
        console.log(`${this.name} phát ra âm thanh.`);
    }
    getName() {
        return this.name;
    }
    setName(name) {
        this.name = name;
    }
    getAge() {
        return this.age;
    }
    setAge(age) {
        this.age = age;
    }
}
class Dog extends Animal {
    breed;
    constructor(name, age, species, breed) {
        super(name, age, species);
        this.breed = breed;
    }
    speak() {
        console.log(`Gâu gâu!`);
    }
}
class Cat extends Animal {
    breed;
    constructor(name, age, species, breed) {
        super(name, age, species);
        this.breed = breed;
    }
    speak() {
        console.log(`Meow meow!`);
    }
}
class Rabbit extends Animal {
    breed;
    constructor(name, age, species, breed) {
        super(name, age, species);
        this.breed = breed;
    }
    speak() {
        console.log(`Squeak!`);
    }
}
let randomAnimal = new Animal("animal", 10, "Mammal");
randomAnimal.speak();
console.log(randomAnimal.getAge());
console.log(randomAnimal.getName());
console.log(randomAnimal.species);
randomAnimal.speak();
let dog = new Dog("Buddy", 5, "Dog", "Golden Retriever");
//# sourceMappingURL=BTTH.js.map