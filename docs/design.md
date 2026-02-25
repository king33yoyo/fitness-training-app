# 设计文档

## 前端架构

### 页面结构

```
- HomeScreen (首页)
  - 功能：显示当天训练计划
  - 组件：WorkoutCard, ProgressChart

- HistoryScreen (历史记录)
  - 功能：查看训练历史
  - 组件：RecordList, FilterBar

- StatsScreen (统计页面)
  - 功能：展示训练统计
  - 组件：WeeklyChart, AchievementBadge

- SettingsScreen (设置页面)
  - 功能：应用设置
  - 组件：SettingsItem, ToggleSwitch
```

### 组件设计

**1. WorkoutCard**
- 显示单个训练动作
- 包含：动作名称、组数、次数、休息时间
- 交互：点击查看视频演示

**2. ProgressChart**
- 展示训练进度图表
- 使用 react-native-chart-kit

**3. RecordList**
- 列表展示历史记录
- 支持按日期筛选

**4. AchievementBadge**
- 成就徽章组件
- 显示连续训练天数

### 导航结构

```
BottomTabNavigator
├── Home (首页)
├── History (历史)
├── Stats (统计)
└── Settings (设置)
```

## 数据流

```
用户操作 → Screen → Service → AsyncStorage
                ↓
              State Update
                ↓
              UI Refresh
```

## 状态管理

使用 React Context + Hooks

```typescript
// WorkoutContext
interface WorkoutContextType {
  currentPlan: WorkoutPlan | null;
  records: WorkoutRecord[];
  loadCurrentPlan: () => Promise<void>;
  saveRecord: (record: WorkoutRecord) => Promise<void>;
  loadRecords: () => Promise<void>;
}
```

## 样式设计

**主题色：**
- Primary: #FF6B6B (活力红)
- Secondary: #4ECDC4 (清新青)
- Background: #F7F7F7
- Text: #2C3E50

**字体：**
- 标题：18-24px, Bold
- 正文：14-16px, Regular
- 辅助：12px, Light

## 关键实现

### 1. 判断今天是哪个训练计划

```typescript
const getTodayPlan = (): WorkoutPlan | null => {
  const today = new Date().getDay(); // 0=周日, 1=周一
  const plans = {
    1: 'A', // 周一
    3: 'B', // 周三
    5: 'C', // 周五
  };
  return plans[today] || null;
};
```

### 2. 保存训练记录

```typescript
const saveRecord = async (record: WorkoutRecord) => {
  const records = await AsyncStorage.getItem('workout_records');
  const parsed = records ? JSON.parse(records) : [];
  parsed.push(record);
  await AsyncStorage.setItem('workout_records', JSON.stringify(parsed));
};
```

### 3. 计算连续训练天数

```typescript
const calculateStreak = (records: WorkoutRecord[]): number => {
  // 按日期排序
  const sorted = records.sort((a, b) =>
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  let streak = 0;
  let currentDate = new Date();

  for (const record of sorted) {
    const recordDate = new Date(record.date);
    const diffDays = Math.floor(
      (currentDate.getTime() - recordDate.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (diffDays <= 2) { // 允许休息日
      streak++;
      currentDate = recordDate;
    } else {
      break;
    }
  }

  return streak;
};
```

## 待办事项

- [x] 项目初始化
- [x] 创建设计文档
- [ ] 实现导航
- [ ] 实现首页
- [ ] 实现历史记录
- [ ] 实现统计页面
- [ ] 添加图表
- [ ] 添加成就系统
- [ ] 添加视频演示
- [ ] 测试
