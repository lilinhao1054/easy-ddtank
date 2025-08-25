#!/usr/bin/env node

import { Command } from "commander";
import MethodFactory from "./method/method-factory";
import MethodMeta from "./method/method-meta";

const program = new Command();

program
  .name("easyddt")
  .description("Easy DDTank command line tool")
  .version("1.0.0", "--version")
  .helpOption("--help", "显示帮助信息");

// 获取所有支持的方法
program
  .command("support")
  .description("所有支持的打法")
  .action(() => {
    const metas = MethodMeta.metas;
    console.log("支持的打法列表:");
    metas.forEach(({ name, description }) => {
      console.log(`- ${name}: ${description}`);
    });
  });

// 添加计算命令
program
  .command("calculate")
  .alias("calc")
  .description("计算角度和力度")
  .option("-m, --method <method>", "打法类型 (65)", "65")
  .option("-h, --horizontal <distance>", "水平距离", "0")
  .option("-v, --vertical <distance>", "垂直距离", "0")
  .option("-w, --wind <speed>", "风速 (正值顺风，负值逆风)", "0")
  .action((options) => {
    const { method, horizontal, vertical, wind } = options;

    const meta = MethodMeta.getMetaByName(method);
    if (!meta) {
      console.error(`不支持的打法: ${method}`);
      return;
    }

    try {
      const horizontalDistance = parseFloat(horizontal);
      const verticalDistance = parseFloat(vertical);
      const windSpeed = parseFloat(wind);

      const methodIns = MethodFactory.createMethod(
        method,
        horizontalDistance,
        verticalDistance,
        windSpeed
      );

      // 计算角度和力度
      const { angle, force } = methodIns.getAngleAndForce();

      console.log(`=== ${meta.name}计算结果 ===`);
      console.log(`水平距离: ${horizontalDistance}`);
      console.log(`垂直距离: ${verticalDistance}`);
      console.log(`风速: ${windSpeed}`);
      console.log(`最终角度: ${angle}°`);
      console.log(`最终力度: ${force}`);
      console.log("================================");
    } catch (error: any) {
      console.error("参数解析失败:", error.message);
    }
  });

program.parse();
