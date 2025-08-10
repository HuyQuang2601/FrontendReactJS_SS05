class Vehicle {
    name: string;
    year: number;
    company: string;
    constructor(name: string, year: number, company: string) {
        this.name = name;
        this.year = year;
        this.company = company;
    }
print(){
    console.log(`Name: ${this.name}`);
    console.log(`Year: ${this.year}`);
    console.log(`Company: ${this.company}`);
 }
}
const vehicle = new Vehicle("Xe máy", 2022, "PTIT");
vehicle.print();