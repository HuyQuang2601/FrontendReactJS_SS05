class Rectangle{
   private width: number;
   private height: number;
   
   constructor(width: number, height: number){
    this.width = width;
    this.height = height;
  }
  gets(): number{
    return this.width * this.height;
  }
  getP(): number{
    return 2 * (this.width + this.height);

  }
  prinInfo(): void{
    console.log(`Width: ${this.width}`);
    console.log(`Height: ${this.height}`);
    console.log(`Area: ${this.gets()}`);
    console.log(`Perimeter: ${this.getP()}`);
  }
}

const rect = new Rectangle(5, 10);
rect.prinInfo();
