import BaseMethod from "./base-method";
import MethodMeta from "./method-meta";

class MethodFactory {
  static createMethod(
    method: string,
    horizontalDistance: number,
    verticalDistance: number,
    windSpeed: number
  ): BaseMethod {
    const MethodClass = MethodMeta.getMetaByName(method)?.constrc;
    if (!MethodClass) {
      throw new Error(`不支持的打法: ${method}`);
    }
    return new MethodClass(horizontalDistance, verticalDistance, windSpeed);
  }
}

export default MethodFactory;
