class Student{
    id: number;
    age: number;
    email: string;

    constructor(id: number, age: number, email: string){
        this.id = id;
        this.age = age;
        this.email = email;
    }
    print(){
    console.log(`ID: ${this.id}`);
    console.log(`Age: ${this.age}`);
    console.log(`Email: ${this.email}`);
  }
}
const student = new Student(1, 20, "abc@gmail.com");
student.print();


