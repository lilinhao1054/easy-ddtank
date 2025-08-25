import HighThrowMethod from "../high-throw-method";

describe("HighThrowMethod", () => {
  describe("边界条件测试", () => {
    test("距离超出范围时应该抛出错误", () => {
      expect(() => new HighThrowMethod(26, 0, 0)).toThrow();
    });
  });

  describe("无高差无风测试", () => {
    const testCases = [
      // 2.5距高抛
      { h: 2.5, expected: { angle: 87, force: 85 } },
      // 5.6距高抛
      { h: 5.6, expected: { angle: 84, force: 91 } },
      // 9.5距高抛
      { h: 9.5, expected: { angle: 80, force: 92.7 } },
      // 12.4距高抛
      { h: 12.4, expected: { angle: 77, force: 93.5 } },
      // 17.7距高抛
      { h: 17.7, expected: { angle: 72, force: 97 } },
    ];

    testCases.forEach(({ h, expected }, idx) => {
      test(`用例${idx + 1}: 水平距离${h}，无高差无风`, () => {
        const method = new HighThrowMethod(h, 0, 0);
        const { angle, force } = method.getAngleAndForce();
        expect(Math.abs(angle - expected.angle)).toBeLessThanOrEqual(1);
        expect(Math.abs(force - expected.force)).toBeLessThanOrEqual(1);
      });
    });
  });

  describe("无高差有风测试", () => {
    const testCases = [
      // 4距4逆风
      { h: 4, v: 0, w: -4, expected: { angle: 78, force: 92 } },
      // 17距4顺风
      { h: 17, v: 0, w: -4, expected: { angle: 65, force: 98 } },
    ];

    testCases.forEach(({ h, v, w, expected }, idx) => {
      test(`用例${idx + 1}: 水平距离${h}，无高差，有风${w}`, () => {
        const method = new HighThrowMethod(h, v, w);
        const { angle, force } = method.getAngleAndForce();
        expect(Math.abs(angle - expected.angle)).toBeLessThanOrEqual(1);
        expect(Math.abs(force - expected.force)).toBeLessThanOrEqual(1);
      });
    });
  });

/*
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
          const method = new HighThrowMethod(h, v, w);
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
          const method = new HighThrowMethod(h, v, w);
          const { angle, force } = method.getAngleAndForce();
          expect(Math.abs(angle - expected.angle)).toBeLessThanOrEqual(1);
          expect(Math.abs(force - expected.force)).toBeLessThanOrEqual(1);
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
          const method = new HighThrowMethod(h, v, w);
          const { angle, force } = method.getAngleAndForce();
          expect(Math.abs(angle - expected.angle)).toBeLessThanOrEqual(1);
          expect(Math.abs(force - expected.force)).toBeLessThanOrEqual(1);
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
          const method = new HighThrowMethod(h, v, w);
          const { angle, force } = method.getAngleAndForce();
          expect(Math.abs(angle - expected.angle)).toBeLessThanOrEqual(1);
          expect(Math.abs(force - expected.force)).toBeLessThanOrEqual(1);
        });
      });
    });
  });
  */
});
