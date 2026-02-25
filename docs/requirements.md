# 需求文档

## 项目信息

- **项目名称：** Fitness Training App
- **创建日期：** 2026-02-25
- **开发者：** Kevin

## 核心功能

1. **训练计划展示**
   - 显示当天的训练计划（周一A/周三B/周五C）
   - 显示每个动作的组数、次数、休息时间

2. **训练记录**
   - 记录实际完成的组数和次数
   - 添加训练感受备注
   - 保存历史记录

3. **进度可视化**
   - 图表展示训练频率
   - 体能提升曲线
   - 完成率统计

4. **成就系统**
   - 打卡徽章
   - 连续训练天数
   - 里程碑奖励

5. **视频演示**
   - 嵌入标准动作视频
   - 动作要领说明

## 目标用户

- 正在进行俄挺训练的用户
- 需要规律训练提醒的健身爱好者
- 想要追踪训练进度的用户

## 特殊要求

- [ ] 不需要后端（本地存储）
- [ ] 不需要用户认证
- [x] 需要数据持久化（AsyncStorage）
- [ ] 不需要推送通知（已有定时任务）

## 技术选型

- **前端：** Expo + TypeScript
- **后端：** 无
- **数据库：** AsyncStorage（本地存储）
- **图表：** react-native-chart-kit
- **视频：** expo-av

## 数据模型

### 训练计划（WorkoutPlan）
```typescript
interface WorkoutPlan {
  id: string;
  name: string; // 'A', 'B', 'C'
  dayOfWeek: number; // 1=周一, 3=周三, 5=周五
  exercises: Exercise[];
}

interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: number;
  restSeconds: number;
  videoUrl?: string;
}
```

### 训练记录（WorkoutRecord）
```typescript
interface WorkoutRecord {
  id: string;
  date: string; // YYYY-MM-DD
  planId: string;
  completedSets: number;
  completedReps: number;
  notes?: string;
  duration: number; // 分钟
}
```

## 时间规划

- 周一（今天）：项目初始化 + 设计文档
- 周二：核心功能开发
- 周三：UI 优化 + 图表
- 周四：成就系统 + 视频
- 周五：测试 + 修复
- 周六：发布 + 总结
