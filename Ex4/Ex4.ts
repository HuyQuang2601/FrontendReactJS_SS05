class Vehicle {
    public name: string;
    protected year: number;
    private company: string;
    readonly id: number;
    constructor(name: string, year: number, company: string, id: number) {
        this.name = name;
        this.year = year;
        this.company = company;
        this.id = id;
    }
    print(){
        console.log(`Name: ${this.name}`);
        console.log(`Year: ${this.year}`);
        console.log(`Company: ${this.company}`);
        console.log(`ID: ${this.id}`);
    }
}
const vehicle = new Vehicle("Xe máy", 2022, "PTIT", 1);
vehicle.print();