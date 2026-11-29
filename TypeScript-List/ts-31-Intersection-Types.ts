// 交叉类型：把多个类型合并成一个
type Person = { name: string };
type Contact = { email: string; phone: string };
type Employee = Person & Contact & { salary: number };

// 必须满足所有类型的属性
const emp: Employee = {
  name: "张三",
  email: "zhangsan@example.com",
  phone: "13800138000",
  salary: 10000
};

// 应用场景：合并 API 响应
type ApiResponses<T> = {
  code: number;
  data: T;
} & (SuccessExtras | ErrorExtras);

type SuccessExtras = { message: "success" };
type ErrorExtras = { error: string };

// TS 优势：组合多个类型，构建更复杂的类型
