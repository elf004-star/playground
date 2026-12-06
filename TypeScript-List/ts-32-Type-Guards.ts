// typeof 类型检查
function processValue(value: string | number | object): number | string {
  if (typeof value === "string") {
    return value.toUpperCase();   // TS 知道这里是 string
  } else if (typeof value === "number") {
    return value * 2;   // TS 知道这里是 number
  } else {
    return Object.keys(value).length;   // TS 知道这里是 object
  }
}

// instanceof 类型守卫
class Animal { move() { } }
class Dog extends Animal { bark() { } }

function processAnimal(animal: Animal) {
  if (animal instanceof Dog) {
    animal.bark();   // TS 知道这里是 Dog
  }
  animal.move();    // 都可以调用
}

// in 类型守卫（检查对象属性）
interface Bird { fly(): void; feathers: number; }
interface Fish { swim(): void; scales: number; }

function movePet(pet: Bird | Fish) {
  if ("fly" in pet) {
    pet.fly();    // TS 知道是 Bird
  } else {
    pet.swim();   // TS 知道是 Fish
  }
}

// 自定义类型守卫（最强大）
function isString(value: unknown): value is string {
  return typeof value === "string";
}

function handleValue(value: unknown) {
  if (isString(value)) {
    value.toUpperCase();    // TS 知道这里是 string
  }
}

// TS 优势：通过类型守卫让 TS 在特定代码块内知道具体类型
