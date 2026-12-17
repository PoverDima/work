class Shape {
  getArea() {
    throw new Error("Метод getArea() має бути реалізований у дочірньому класі.");
  }
}

class Rectangle extends Shape {
  constructor(width, height) {
    super();
    this.width = width;
    this.height = height;
  }

  getArea() {
    return this.width * this.height;
  }
}

class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }

  getArea() {
    return Math.PI * Math.pow(this.radius, 2);
  }
}

class Triangle extends Shape {
  constructor(base, height) {
    super();
    this.base = base;
    this.height = height;
  }

  getArea() {
    return 0.5 * this.base * this.height;
  }
}

// Перевірка роботи
const shapes = [
  new Rectangle(5, 10),
  new Circle(4),
  new Triangle(6, 8)
];

for (const shape of shapes) {
  console.log(`Площа фігури (${shape.constructor.name}): ${shape.getArea().toFixed(2)}`);
}
