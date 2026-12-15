// 映射类型：基于已有类型创建新类型
type User = {
  name: string;
  age: number;
  email: string;
};

// 把所有属性变成可选（类似 Partial 的原理）
type OptionlUser = {
  [k in keyof User]?: User[k];
};
// 结果：{name?: string; age?: number; email?: string;}

// 把所有属性变成只读（类似 Readonly 的原理）
type ReadonlyUser = {
  readonly [K in keyof User]: User[K];
};

// 结合 as 重命名键
type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};
type UserGetters = Getters<User>;
// 结果：{getName: () => string; getAge: () => number; getEmail: () => string;}

// TS 优势：批量转换类型，减少重复定义
