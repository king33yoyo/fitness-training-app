# Fitness Training App 💪

> 俄挺训练助手 - 追踪你的训练进度，完成2026年俄挺目标！

## 功能

- ✅ 训练计划展示（周一A/周三B/周五C）
- ✅ 训练记录保存
- ✅ 进度可视化统计
- ✅ 成就系统
- ✅ 视频演示（即将推出）

## 技术栈

- **Expo** - 跨平台开发框架
- **TypeScript** - 类型安全
- **React Navigation** - 导航
- **AsyncStorage** - 本地数据存储

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npx expo start

# 在模拟器/真机测试
# 按 'i' 打开 iOS 模拟器
# 按 'a' 打开 Android 模拟器
```

## 项目结构

```
src/
├── screens/          # 页面
│   ├── HomeScreen.tsx
│   ├── HistoryScreen.tsx
│   ├── StatsScreen.tsx
│   └── SettingsScreen.tsx
├── components/       # 组件
│   └── WorkoutCard.tsx
├── navigation/       # 导航
│   └── index.tsx
├── services/         # 服务
│   └── storage.ts
├── types/           # 类型
│   └── index.ts
└── utils/           # 工具
```

## 训练计划

### 训练A（周一）
1. 标准俯卧撑：3组 × 15次
2. 窄距俯卧撑：3组 × 10次
3. 平板支撑：3组 × 45秒
4. 登山跑：3组 × 20次

### 训练B（周三）
1. 钻石俯卧撑：3组 × 8次
2. 宽距俯卧撑：3组 × 12次
3. 侧平板支撑：2组 × 30秒/侧
4. 死虫动作：3组 × 15次

### 训练C（周五）
1. 标准俯卧撑：3组 × 20次（测试极限）
2. 靠墙静蹲：3组 × 30秒
3. 卷腹：3组 × 15次
4. 桥式：3组 × 10次

## 开发进度

- [x] 项目初始化
- [x] 设计文档
- [x] 核心功能开发
- [x] UI 优化
- [ ] 视频演示功能
- [ ] 测试
- [ ] 发布

## 作者

Kevin (king33yoyo)

## License

MIT
