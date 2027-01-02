type ReturnOf<T> = T extends (...args: any[]) => infer R ? R : never;

type Fn = () => string;
type R = ReturnOf<Fn>; // string
