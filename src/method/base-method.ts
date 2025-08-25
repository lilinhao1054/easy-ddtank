abstract class BaseMethod {
  constructor(
    protected horizontalDistance: number,
    protected verticalDistance: number,
    protected windSpeed: number
  ) {}

  protected get screenDiff(): number {
    return this.verticalDistance / 5;
  }

  /**
   * 获取基础力度(力度表)
   * @param horizontalDistance 水平距离
   */
  protected abstract getBaseForce(horizontalDistance: number): number;

  /**
   * 获取高差力
   * @param horizontalDistance 水平距离
   * @param verticalDistance 垂直距离
   */
  protected abstract getHeightDiffForce(
    horizontalDistance: number,
    verticalDistance: number
  ): number;

  /**
   * 获取高差风补力
   * @param windSpeed 风速
   * @param horizontalDistance 水平距离
   * @param screenDiff 屏幕差值
   */
  protected abstract getHeightDiffWindCompensationForce(
    windSpeed: number,
    horizontalDistance: number,
    screenDiff: number
  ): number;

  protected abstract getAngle(): number;

  protected abstract getForce(): number;

  /**
   * 线性插值计算
   * @param table 数值表
   * @param index 索引值
   * @returns 插值后的结果
   */
  protected linearInterpolation(table: number[], index: number): number {
    const lower = Math.floor(index);
    const upper = Math.ceil(index);

    const lowerValue = table[lower];
    const upperValue = table[upper];
    const ratio = index - lower;

    return lowerValue + (upperValue - lowerValue) * ratio;
  }

  protected abstract reconcileAngleAndForce(
    angle: number,
    force: number
  ): { angle: number; force: number };

  getAngleAndForce(): { angle: number; force: number } {
    return this.reconcileAngleAndForce(this.getAngle(), this.getForce());
  }
}

export default BaseMethod;
