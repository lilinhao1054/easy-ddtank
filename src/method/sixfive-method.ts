import BaseMethod from "./base-method";

class SixFiveMethod extends BaseMethod {
  private FORCE_TABLE = [
    0, 15, 22, 28, 33.5, 38, 42, 46.5, 50, 53.5, 57, 60.5, 63.5, 66.5, 69.5,
    72.5, 75.5, 78.5, 81.5, 84.3, 87, 89.5, 92.5, 95, 97.5, 100,
  ];

  private HIGH_TO_LOW_DIFF_TABLE = [
    // 距离: 0-25，每行26列
    // 0高差: 全为0
    [
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0,
    ],

    // 1高差: 根据图片中的值进行线性插值
    // 1-2距: -3, 3-5距: -2, 8距: -1.5, 10距: -1.5, 13距: -1, 15距: -1, 18距: -1, 20距: -1, 23距: -1
    [
      0, -3, -3, -2.5, -2, -2, -1.75, -1.5, -1.5, -1.5, -1.5, -1.25, -1, -1, -1,
      -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1,
    ],

    // 2高差: 根据图片中的值进行线性插值
    // 1-2距: -4.5, 3-5距: -3.5, 8距: -2.5, 10距: -2.5, 13距: -2, 15距: -2, 18距: -2, 20距: -1.5, 23距: -1.5
    [
      0, -4.5, -4.5, -4, -3.5, -3.5, -3, -2.5, -2.5, -2.5, -2.25, -2, -2, -2,
      -2, -2, -1.75, -1.5, -1.5, -1.5, -1.5, -1.5, -1.5, -1.5, -1.5, -1.5,
    ],

    // 3高差: 根据图片中的值进行线性插值
    // 1-2距: -6, 3-5距: -5, 8距: -4, 10距: -3.5, 13距: -3, 15距: -3, 18距: -2.5, 20距: -2.5, 23距: -2.5
    [
      0, -6, -6, -5.5, -5, -5, -4.5, -4, -4, -3.5, -3.25, -3, -3, -3, -3, -3,
      -2.75, -2.5, -2.5, -2.5, -2.5, -2.5, -2.5, -2.5, -2.5, -2.5,
    ],

    // 4高差: 根据图片中的值进行线性插值
    // 1-2距: -6.5, 3-5距: -6, 8距: -5, 10距: -4.5, 13距: -4, 15距: -4, 18距: -3.5, 20距: -3.5, 23距: -3
    [
      0, -6.5, -6.5, -6.25, -6, -6, -5.5, -5, -5, -4.5, -4.25, -4, -4, -4, -4,
      -4, -3.75, -3.5, -3.5, -3.5, -3.25, -3, -3, -3, -3, -3,
    ],

    // 5高差: 根据图片中的值进行线性插值
    // 1-2距: -7, 3-5距: -7, 8距: -6, 10距: -5.5, 13距: -5, 15距: -4.5, 18距: -4.5, 20距: -4, 23距: -4
    [
      0, -7, -7, -7, -7, -7, -6.5, -6, -6, -5.5, -5.25, -5, -5, -4.75, -4.5,
      -4.5, -4.5, -4.5, -4.5, -4.25, -4, -4, -4, -4, -4, -4,
    ],
  ];

  private LOW_TO_HIGH_DIFF_TABLE = [
    // 距离: 0-25，每行26列
    // 0高差: 全为0
    [
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0,
    ],

    // 1高差: 根据图片中的值进行线性插值
    // 5距: 2, 8距: 1.5, 10距: 1.5, 13距: 1, 15距: 1, 18距: 1, 20距: 1, 23距: 1
    [
      0, 2, 2, 2, 2, 2, 1.75, 1.5, 1.5, 1.5, 1.5, 1.25, 1, 1, 1, 1, 1, 1, 1, 1,
      1, 1, 1, 1, 1, 1,
    ],

    // 2高差: 根据图片中的值进行线性插值
    // 5距: 4.5, 8距: 3.5, 10距: 3, 13距: 2.5, 15距: 2, 18距: 2, 20距: 1.5, 23距: 1.5
    [
      0, 4.5, 4.5, 4.5, 4.5, 4.5, 4, 3.5, 3.5, 3.25, 3, 2.75, 2.5, 2.25, 2, 2,
      2, 2, 2, 1.75, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5,
    ],

    // 3高差: 根据图片中的值进行线性插值
    // 5距: 8, 8距: 5.5, 10距: 4.5, 13距: 4, 15距: 3.5, 18距: 3, 20距: 2.5, 23距: 2.5
    [
      0, 8, 8, 8, 8, 8, 6.75, 5.5, 5.5, 5, 4.5, 4.25, 4, 3.75, 3.5, 3.25, 3, 3,
      3, 2.75, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5,
    ],

    // 4高差: 根据图片中的值进行线性插值
    // 5距: 12, 8距: 7.5, 10距: 6.5, 13距: 5.5, 15距: 5, 18距: 4.5, 20距: 3.5, 23距: 3.5
    [
      0, 12, 12, 12, 12, 12, 9.75, 7.5, 7.5, 7, 6.5, 6, 5.5, 5.25, 5, 4.75, 4.5,
      4.5, 4.5, 4, 3.5, 3.5, 3.5, 3.5, 3.5, 3.5,
    ],

    // 5高差: 根据图片中的值进行线性插值
    // 5距: 18, 8距: 10.5, 10距: 8.5, 13距: 7, 15距: 6, 18距: 5.5, 20距: 5, 23距: 4.5
    [
      0, 18, 18, 18, 18, 18, 14.25, 10.5, 10.5, 9.5, 8.5, 7.75, 7, 6.5, 6, 5.75,
      5.5, 5.5, 5.5, 5.25, 5, 4.75, 4.5, 4.5, 4.5, 4.5,
    ],
  ];

  private HIGH_TO_LOW_WIND_COMPENSATION_FACTOR_TABLE = [
    0, 0, 0, 0, 1, 1, 1, 0.8, 0.8, 0.8, 0.6, 0.6, 0.6, 0.6, 0.5, 0.5, 0.5, 0.5,
    0.5, 0.5, 0.5, 0.4, 0.4, 0.4, 0.4, 0.4,
  ];

  private MAX_HORIZONTAL_DISTANCE = 25;

  constructor(
    horizontalDistance: number,
    verticalDistance: number,
    windSpeed: number
  ) {
    super(horizontalDistance, verticalDistance, windSpeed);
    if (
      horizontalDistance < 0 ||
      horizontalDistance > this.MAX_HORIZONTAL_DISTANCE
    ) {
      throw new Error(`水平距离必须在0到${this.MAX_HORIZONTAL_DISTANCE}之间`);
    }
    if (verticalDistance < -5 || verticalDistance > 5) {
      throw new Error(`垂直距离必须在-5到5之间`);
    }
  }

  protected getHeightDiffForce(
    horizontalDistance: number,
    verticalDistance: number
  ): number {
    const solvedVerticalDistance = Math.round(Math.abs(verticalDistance));
    if (verticalDistance < 0) {
      return this.linearInterpolation(
        this.HIGH_TO_LOW_DIFF_TABLE[solvedVerticalDistance],
        horizontalDistance
      );
    } else {
      return this.linearInterpolation(
        this.LOW_TO_HIGH_DIFF_TABLE[solvedVerticalDistance],
        horizontalDistance
      );
    }
  }

  protected getBaseForce(horizontalDistance: number): number {
    return this.linearInterpolation(this.FORCE_TABLE, horizontalDistance);
  }

  protected getHeightDiffWindCompensationForce(
    windSpeed: number,
    horizontalDistance: number,
    screenDiff: number
  ): number {
    if (screenDiff < 0) {
      const factor = this.linearInterpolation(
        this.HIGH_TO_LOW_WIND_COMPENSATION_FACTOR_TABLE,
        horizontalDistance
      );
      const force = windSpeed * screenDiff * factor;
      return force;
    } else {
      const factor = (() => {
        if (horizontalDistance <= 10) {
          return windSpeed > 0 ? 0.3 : 0;
        } else {
          return windSpeed > 0 ? 0.4 : 0.2;
        }
      })();
      const force = windSpeed * screenDiff * factor;
      return force;
    }
  }

  protected getAngle(): number {
    return 65 + this.windSpeed * 1.14 * 2;
  }

  protected getForce(): number {
    return (
      this.getBaseForce(this.horizontalDistance) +
      this.getHeightDiffForce(this.horizontalDistance, this.verticalDistance) +
      this.getHeightDiffWindCompensationForce(
        this.windSpeed,
        this.horizontalDistance,
        this.screenDiff
      )
    );
  }

  public reconcileAngleAndForce(
    angle: number,
    force: number
  ): { angle: number; force: number } {
    const factor = this.horizontalDistance <= 20 ? 0.3 : 0.2;
    const nearestAngleInt = Math.round(angle);
    const angleDiff = nearestAngleInt - angle;
    const sovledForce = Number((force + angleDiff / (factor * 2)).toFixed(1));
    return { angle: nearestAngleInt, force: sovledForce };
  }
}

export default SixFiveMethod;
