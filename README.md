# Easy DDTank CLI

## 安装

```bash
npm install -g easy-ddtank
```

## 使用

安装好后，可以使用以下命令：

```bash
# 显示帮助信息
easyddt help
# 或者
easyddt --help

# 显示版本信息
easyddt --version

# 显示所有支持的打法
easyddt support

# 计算65度打法的角度和力度
easyddt calculate -m 65 -h 10.5 -v -2 -w 3
# 或者使用简写
easyddt calc -m 65 -h 10.5 -v -2 -w 3

# 参数说明：
# -m, --method: 打法类型 (目前只支持65)
# -h, --horizontal: 水平距离
# -v, --vertical: 垂直距离 (正值表示目标在上方，负值表示目标在下方)
# -w, --wind: 风速 (正值表示顺风，负值表示逆风)
```

## 开发

```bash
# 安装依赖
npm install

# 构建项目 (使用Rollup)
npm run build

# 开发模式构建 (监听文件变化)
npm run build:dev

# 运行测试
npm test

# 监听模式运行测试
npm run test:watch

# 生成测试覆盖率报告
npm run test:coverage
```