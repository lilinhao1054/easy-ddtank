import BaseMethod from "./base-method";

class TwoZeroMethod extends BaseMethod {
  constructor(
    horizontalDistance: number,
    verticalDistance: number,
    windSpeed: number
  ) {
    super(horizontalDistance, verticalDistance, windSpeed);
  }

  protected getBaseForce(horizontalDistance: number): number {
    return 0;
  }

  protected getHeightDiffForce(
    horizontalDistance: number,
    verticalDistance: number
  ): number {
    return 0;
  }

  protected getWindCompensationForce(
    windSpeed: number,
    horizontalDistance: number,
    screenDiff: number
  ): number {
    return 0;
  }

  protected getAngle(): number {
    return 0;
  }

  protected getForce(): number {
    return 0;
  }

  protected reconcileAngleAndForce(
    angle: number,
    force: number
  ): { angle: number; force: number } {
    return { angle, force };
  }
}

export default TwoZeroMethod;
