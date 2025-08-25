import BaseMethod from "./base-method";
import SixFiveMethod from "./sixfive-method";
import TwoZeroMethod from "./twozero-method";

// 用于类型安全的构造函数类型
type MethodConstructor = new (
  horizontalDistance: number,
  verticalDistance: number,
  windSpeed: number
) => BaseMethod;

class MethodMeta {
  constructor(
    public readonly name: string,
    public readonly description: string,
    public readonly constrc: MethodConstructor
  ) {}

  static get metas(): MethodMeta[] {
    return [
      new MethodMeta("65", "65度打法", SixFiveMethod),
      new MethodMeta("20", "20度打法", TwoZeroMethod),
    ];
  }

  static getMetaByName(name: string): MethodMeta | undefined {
    return this.metas.find((meta) => meta.name === name);
  }
}

export default MethodMeta;
