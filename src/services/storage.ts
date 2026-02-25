import AsyncStorage from '@react-native-async-storage/async-storage';
import { WorkoutPlan, WorkoutRecord, WorkoutStats, WeeklyData } from '../types';

// 存储键
const STORAGE_KEYS = {
  WORKOUT_RECORDS: 'workout_records',
  ACHIEVEMENTS: 'achievements',
};

// 训练计划数据（固定）
export const WORKOUT_PLANS: WorkoutPlan[] = [
  {
    id: 'plan-a',
    name: '训练A',
    dayOfWeek: 1, // 周一
    exercises: [
      {
        id: 'a1',
        name: '标准俯卧撑',
        sets: 3,
        reps: 15,
        restSeconds: 60,
        description: '双手与肩同宽，身体保持一条直线',
      },
      {
        id: 'a2',
        name: '窄距俯卧撑',
        sets: 3,
        reps: 10,
        restSeconds: 60,
        description: '双手靠近，锻炼三头肌',
      },
      {
        id: 'a3',
        name: '平板支撑',
        sets: 3,
        reps: 45, // 秒
        restSeconds: 60,
        description: '保持身体稳定，收紧核心',
      },
      {
        id: 'a4',
        name: '登山跑',
        sets: 3,
        reps: 20,
        restSeconds: 60,
        description: '快速交替抬腿，保持核心稳定',
      },
    ],
  },
  {
    id: 'plan-b',
    name: '训练B',
    dayOfWeek: 3, // 周三
    exercises: [
      {
        id: 'b1',
        name: '钻石俯卧撑',
        sets: 3,
        reps: 8,
        restSeconds: 60,
        description: '双手成钻石形，高强度训练',
      },
      {
        id: 'b2',
        name: '宽距俯卧撑',
        sets: 3,
        reps: 12,
        restSeconds: 60,
        description: '双手宽于肩，锻炼胸肌',
      },
      {
        id: 'b3',
        name: '侧平板支撑',
        sets: 2,
        reps: 30, // 秒/侧
        restSeconds: 60,
        description: '侧身支撑，锻炼侧腹',
      },
      {
        id: 'b4',
        name: '死虫动作',
        sets: 3,
        reps: 15,
        restSeconds: 60,
        description: '仰卧交替伸展对侧手脚',
      },
    ],
  },
  {
    id: 'plan-c',
    name: '训练C',
    dayOfWeek: 5, // 周五
    exercises: [
      {
        id: 'c1',
        name: '标准俯卧撑',
        sets: 3,
        reps: 20,
        restSeconds: 60,
        description: '测试极限',
      },
      {
        id: 'c2',
        name: '靠墙静蹲',
        sets: 3,
        reps: 30, // 秒
        restSeconds: 60,
        description: '背靠墙，大腿与地面平行',
      },
      {
        id: 'c3',
        name: '卷腹',
        sets: 3,
        reps: 15,
        restSeconds: 60,
        description: '仰卧起坐的上半部分',
      },
      {
        id: 'c4',
        name: '桥式',
        sets: 3,
        reps: 10,
        restSeconds: 60,
        description: '仰卧抬起臀部',
      },
    ],
  },
];

// 获取今天的训练计划
export const getTodayPlan = (): WorkoutPlan | null => {
  const today = new Date().getDay(); // 0=周日, 1=周一
  return WORKOUT_PLANS.find(plan => plan.dayOfWeek === today) || null;
};

// 保存训练记录
export const saveWorkoutRecord = async (record: WorkoutRecord): Promise<void> => {
  try {
    const records = await getWorkoutRecords();
    records.push(record);
    await AsyncStorage.setItem(STORAGE_KEYS.WORKOUT_RECORDS, JSON.stringify(records));
  } catch (error) {
    console.error('保存训练记录失败:', error);
    throw error;
  }
};

// 获取所有训练记录
export const getWorkoutRecords = async (): Promise<WorkoutRecord[]> => {
  try {
    const records = await AsyncStorage.getItem(STORAGE_KEYS.WORKOUT_RECORDS);
    return records ? JSON.parse(records) : [];
  } catch (error) {
    console.error('获取训练记录失败:', error);
    return [];
  }
};

// 计算统计数据
export const calculateStats = async (): Promise<WorkoutStats> => {
  const records = await getWorkoutRecords();

  // 总训练次数
  const totalWorkouts = records.length;

  // 连续训练天数
  const streakDays = calculateStreak(records);

  // 总组数和次数
  const totalSets = records.reduce((sum, r) => sum + r.completedSets, 0);
  const totalReps = records.reduce((sum, r) => sum + r.completedReps, 0);

  // 最近7天数据
  const weeklyData = getWeeklyData(records);

  return {
    totalWorkouts,
    streakDays,
    totalSets,
    totalReps,
    weeklyData,
  };
};

// 计算连续训练天数
const calculateStreak = (records: WorkoutRecord[]): number => {
  if (records.length === 0) return 0;

  // 按日期排序（降序）
  const sorted = [...records].sort((a, b) =>
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  let streak = 0;
  let currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0);

  for (const record of sorted) {
    const recordDate = new Date(record.date);
    recordDate.setHours(0, 0, 0, 0);

    const diffDays = Math.floor(
      (currentDate.getTime() - recordDate.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (diffDays <= 2) { // 允许休息日（周一/三/五训练，最多隔2天）
      streak++;
      currentDate = recordDate;
    } else {
      break;
    }
  }

  return streak;
};

// 获取最近7天数据
const getWeeklyData = (records: WorkoutRecord[]): WeeklyData[] => {
  const data: WeeklyData[] = [];
  const today = new Date();

  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];

    const count = records.filter(r => r.date === dateStr).length;
    data.push({ date: dateStr, count });
  }

  return data;
};
