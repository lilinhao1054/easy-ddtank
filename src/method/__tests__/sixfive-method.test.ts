import SixFiveMethod from "../sixfive-method";

const calcAngleCompensationForce = (
  angle: number,
  angleExpected: number,
  force: number,
  h: number
) => {
  const factor = h <= 20 ? 0.3 : 0.2;
  const angleDiff = angleExpected - angle;
  const sovledForce = Number((force + angleDiff / (factor * 2)).toFixed(1));
  return sovledForce;
};

describe("SixFiveMethod", () => {
  describe("边界条件测试", () => {
    test("距离超出范围时应该抛出错误", () => {
      expect(() => new SixFiveMethod(26, 0, 0)).toThrow();
    });
  });

  describe("无高差无风测试", () => {
    const testCases = [
      { h: 0, expected: { angle: 65, force: 0 } },
      { h: 1, expected: { angle: 65, force: 15 } },
      { h: 5, expected: { angle: 65, force: 38 } },
      { h: 10, expected: { angle: 65, force: 57 } },
      { h: 15, expected: { angle: 65, force: 72.5 } },
      { h: 20, expected: { angle: 65, force: 87 } },
      { h: 25, expected: { angle: 65, force: 100 } },
      { h: 7.5, expected: { angle: 65, force: 48 } }, // 插值点
      { h: 12.3, expected: { angle: 65, force: 64.5 } }, // 插值点
    ];

    testCases.forEach(({ h, expected }) => {
      test(`水平距离${h}，无高差无风`, () => {
        const method = new SixFiveMethod(h, 0, 0);
        const { angle, force } = method.getAngleAndForce();
        expect(Math.abs(angle - expected.angle)).toBeLessThanOrEqual(1);
        expect(
          Math.abs(
            calcAngleCompensationForce(angle, expected.angle, force, h) -
              expected.force
          )
        ).toBeLessThanOrEqual(1);
      });
    });
  });

  describe("无高差有风测试", () => {
    const testCases = [
      // 15距2.8顺风
      { h: 15, v: 0, w: 2.8, expected: { angle: 71, force: 72 } },
      // 14.5距3.8逆风
      { h: 14.5, v: 0, w: -3.8, expected: { angle: 57, force: 72 } },
      // 17距4.0逆风
      { h: 17, v: 0, w: -4.0, expected: { angle: 56, force: 79.5 } },
    ];

    testCases.forEach(({ h, v, w, expected }, idx) => {
      test(`用例${idx + 1}: 水平距离${h}，无高差，有风${w}`, () => {
        const method = new SixFiveMethod(h, v, w);
        const { angle, force } = method.getAngleAndForce();
        expect(Math.abs(angle - expected.angle)).toBeLessThanOrEqual(1);
        expect(
          Math.abs(
            calcAngleCompensationForce(angle, expected.angle, force, h) -
              expected.force
          )
        ).toBeLessThanOrEqual(1);
      });
    });
  });

  describe("有高差无风测试", () => {
    describe("低打高", () => {
      const testCases = [
        // 13距4高差
        { h: 13, v: 4, w: 0, expected: { angle: 65, force: 72 } },
        // 10距4高差
        { h: 10, v: 4, w: 0, expected: { angle: 65, force: 63.5 } },
        // 8距5高差
        { h: 8, v: 5, w: 0, expected: { angle: 65, force: 60.5 } },
        // 5距3高差
        { h: 5, v: 3, w: 0, expected: { angle: 65, force: 46 } },
        // 13距5高差
        { h: 13, v: 5, w: 0, expected: { angle: 65, force: 73.5 } },
        // 18距5高差
        { h: 18, v: 5, w: 0, expected: { angle: 65, force: 87 } },
      ];

      testCases.forEach(({ h, v, w, expected }, idx) => {
        test(`用例${idx + 1}: 水平距离${h}，无风，有高差${v}`, () => {
          const method = new SixFiveMethod(h, v, w);
          const { angle, force } = method.getAngleAndForce();
          expect(Math.abs(angle - expected.angle)).toBeLessThanOrEqual(1);
          expect(
            Math.abs(
              calcAngleCompensationForce(angle, expected.angle, force, h) -
                expected.force
            )
          ).toBeLessThanOrEqual(1);
        });
      });
    });

    describe("高打低", () => {
      const testCases = [
        // 18距-3高差
        { h: 18, v: -3, w: 0, expected: { angle: 65, force: 79 } },
        // 8距-5高差
        { h: 8, v: -5, w: 0, expected: { angle: 65, force: 44 } },
        // 20距-4高差
        { h: 20, v: -4, w: 0, expected: { angle: 65, force: 83.5 } },
        // 9.3距-1高差
        { h: 9.3, v: -1, w: 0, expected: { angle: 65, force: 53 } },
        // 1.5距-5高差
        { h: 1.5, v: -5, w: 0, expected: { angle: 65, force: 12 } },
      ];

      testCases.forEach(({ h, v, w, expected }, idx) => {
        test(`用例${idx + 1}: 水平距离${h}，无风，有高差${v}`, () => {
          const method = new SixFiveMethod(h, v, w);
          const { angle, force } = method.getAngleAndForce();
          expect(Math.abs(angle - expected.angle)).toBeLessThanOrEqual(1);
          expect(
            Math.abs(
              calcAngleCompensationForce(angle, expected.angle, force, h) -
                expected.force
            )
          ).toBeLessThanOrEqual(1);
        });
      });
    });
  });

  describe("有高差有风测试", () => {
    describe("高打低", () => {
      const testCases = [
        // 5距-5高差，顺风3
        { h: 5, v: -5, w: 3, expected: { angle: 72, force: 28 } },
        // 15距-5高差，逆风4
        { h: 15, v: -5, w: -4, expected: { angle: 56, force: 70 } },
        // 14距-2.5高差，逆风4.2
        { h: 14, v: -2.5, w: -4.2, expected: { angle: 56, force: 69 } },
        // 15距-5高差，顺风3
        { h: 15, v: -5, w: 3, expected: { angle: 71, force: 65 } },
        // 15距-5高差，逆风3
        { h: 15, v: -5, w: -3, expected: { angle: 59, force: 71 } },
      ];

      testCases.forEach(({ h, v, w, expected }, idx) => {
        test(`用例${idx + 1}: 水平距离${h}，有风${w}，有高差${v}`, () => {
          const method = new SixFiveMethod(h, v, w);
          const { angle, force } = method.getAngleAndForce();
          expect(Math.abs(angle - expected.angle)).toBeLessThanOrEqual(1);
          expect(
            Math.abs(
              calcAngleCompensationForce(angle, expected.angle, force, h) -
                expected.force
            )
          ).toBeLessThanOrEqual(1);
        });
      });
    });

    describe("低打高", () => {
      const testCases = [
        // 10距5高差，顺风3.1
        { h: 10, v: 5, w: 3.1, expected: { angle: 71, force: 65 } },
        // 15距2.5高差，逆风4.4
        { h: 15, v: 2.5, w: -4.1, expected: { angle: 55, force: 75 } },
        // 10距5高差，顺风4
        { h: 10, v: 5, w: 4, expected: { angle: 73, force: 65.5 } },
      ];

      testCases.forEach(({ h, v, w, expected }, idx) => {
        test(`用例${idx + 1}: 水平距离${h}，有风${w}，有高差${v}`, () => {
          const method = new SixFiveMethod(h, v, w);
          const { angle, force } = method.getAngleAndForce();
          expect(Math.abs(angle - expected.angle)).toBeLessThanOrEqual(1);
          expect(
            Math.abs(
              calcAngleCompensationForce(angle, expected.angle, force, h) -
                expected.force
            )
          ).toBeLessThanOrEqual(1);
        });
      });
    });
  });
});
