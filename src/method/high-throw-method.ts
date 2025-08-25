import BaseMethod from "./base-method";

class HighThrowMethod extends BaseMethod {
  constructor(
    horizontalDistance: number,
    verticalDistance: number,
    windSpeed: number
  ) {
    super(horizontalDistance, verticalDistance, windSpeed);
    if (horizontalDistance < 0 || horizontalDistance > 25) {
      throw new Error(`水平距离必须在0到25之间`);
    }
    if (verticalDistance < -5 || verticalDistance > 5) {
      throw new Error(`垂直距离必须在-5到5之间`);
    }
  }

  private FORCE_TABLE = [
    95, // 0
    95, // 1
    95, // 2
    95, // 3
    95, // 4
    95, // 5
    95.5, // 6
    95.5, // 7
    95.5, // 8
    95.5, // 9
    95.7, // 10
    96, // 11
    96.2, // 12
    96.5, // 13
    96.5, // 14
    96.7, // 15
    97.5, // 16
    97.8, // 17
    98, // 18
    98.5, // 19
    99, // 20
    99, // 21
    99, // 22
    99.5, // 23
    100, // 24
    100, // 25
  ];

  protected getBaseForce(horizontalDistance: number): number {
    const nearestDistanceInt = Math.ceil(horizontalDistance);
    return this.FORCE_TABLE[nearestDistanceInt];
  }

  protected getHeightDiffForce(
    horizontalDistance: number,
    verticalDistance: number
  ): number {
    return 0;
  }

  protected getHeightDiffWindCompensationForce(
    windSpeed: number,
    horizontalDistance: number,
    screenDiff: number
  ): number {
    return 0;
  }

  private WIND_COMPENSATION_FORCE_TABLE = {
    0:   [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    1:   [0, 2, 1, 0.7, 0.5, 0.4, 0.3, 0.2, 0.1, 0.1, 0, 0, 0, -0.1, -0.2, -0.2, -0.2, -0.3,-0.3, -0.3, -0.3, -0.4, -0.4, -0.4, -0.4, -0.4],
    "-1": [0, -2, -1, -0.7, -0.5, -0.4, -0.3, -0.2, -0.1, -0.1, 0, 0, 0, 0.1, 0.1, 0.2, 0.2, 0.2, 0.2, 0.3, 0.3, 0.3, 0.4, 0.5, 0.5, 0.5],
    2:   [0, 5, 2, 1.5, 1, 0.7, 0.5, 0.4, 0.3, 0.1, 0, 0, -0.1, -0.2, -0.3, -0.4, -0.5, -0.5, -0.6, -0.7, -0.7, -0.8, -0.8, -0.8, -0.8, -0.8],
    "-2": [0, -4.5, -2, -1.5, -1, -0.7, -0.5, -0.4, -0.3, -0.1, -0.2, 0, 0.1, 0.2, 0.2, 0.3, 0.3, 0.4, 0.4, 0.5, 0.6, 0.6, 0.8, 0.8, 0.8, 0.8, 0.8],
    3:   [0, 9, 4, 2.5, 1.5, 1, 1, 0.5, 0.3, 0.2, 0, -0.1, -0.2, -0.3, -0.5, -0.5, -0.7, -0.8, -0.9, -1, -1, -1.2, -1.2, -1.3, -1.3, -1.3],
    "-3": [0, -7, -4, -2.5, -2, -1.5, -1, -1, -0.5, -0.4, -0.3, 0, 0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.1, 1.2, 1.2, 1.2],
    4:   [0, 14, 6, 3.5, 2.5, 2, 1.5, 1, 0.6, 0.3, 0.1, 0, 0, -0.4, -0.6, -0.7, -0.9, -1, -1.2, -1.3, -1.4, -1.5, -1.6, -1.7, -1.7, -1.7],
    "-4": [0, -10, -6, -3.5, -3, -2, -1.5, -1, -0.8, -0.7, -0.6, -0.3, 0, 0, 0.1, 0.3, 0.4, 0.5, 0.7, 0.8, 1, 1.1, 1.3, 1.5, 1.5, 1.5],
    5:   [0, 22, 9, 5, 4, 2.5, 2, 1.5, 1, 0.6, 0.2, 0.1, -0.2, -0.4, -0.7, -0.8, -1, -1.2, -1.4, -1.5, -1.7, -1.9, -1.9, -2.1, -2.1, -2.1],
    "-5": [0, -14, -8, -5, -4, -3, -2,5, -2, -1.5, -1.2, -1, -0.7, -0.4, -0.2, -0.1, 0.2, 0.3, 0.5, 0.7, 0.9, 1.1, 1.3, 1.5, 1.7, 1.7, 1.7],
  }

  private getWindCompensationForce(
    windSpeed: number,
    horizontalDistance: number,
  ): number {
    const nearestDistanceInt = Math.ceil(horizontalDistance);
    const nearestWindSpeedInt = Math.ceil(windSpeed);
    const windCompensationForce = (this.WIND_COMPENSATION_FORCE_TABLE as any)[nearestWindSpeedInt][nearestDistanceInt];
    return windCompensationForce;
  }

  protected getAngle(): number {
    return 90 - Math.ceil(this.horizontalDistance) + 2 * this.windSpeed;
  }

  protected getForce(): number {
    return this.getBaseForce(this.horizontalDistance) + this.getWindCompensationForce(this.windSpeed, this.horizontalDistance);
  }

  public reconcileAngleAndForce(
    angle: number,
    force: number
  ): { angle: number; force: number } {
    const distanceDiff =
      Math.ceil(this.horizontalDistance) - this.horizontalDistance;
    const factor = Math.ceil(this.horizontalDistance) / 60; // 1力影响factor距
    const sovledForce = Number((force - distanceDiff / factor).toFixed(1));
    return { angle, force: sovledForce };
  }
}

export default HighThrowMethod;
