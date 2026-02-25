// 训练计划类型
export interface WorkoutPlan {
  id: string;
  name: string; // 'A', 'B', 'C'
  dayOfWeek: number; // 1=周一, 3=周三, 5=周五
  exercises: Exercise[];
}

// 训练动作类型
export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: number;
  restSeconds: number;
  videoUrl?: string;
  description?: string;
}

// 训练记录类型
export interface WorkoutRecord {
  id: string;
  date: string; // YYYY-MM-DD
  planId: string;
  planName: string;
  completedSets: number;
  completedReps: number;
  notes?: string;
  duration: number; // 分钟
  createdAt: number; // timestamp
}

// 成就类型
export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: number;
}

// 统计数据类型
export interface WorkoutStats {
  totalWorkouts: number;
  streakDays: number;
  totalSets: number;
  totalReps: number;
  weeklyData: WeeklyData[];
}

export interface WeeklyData {
  date: string;
  count: number;
}
