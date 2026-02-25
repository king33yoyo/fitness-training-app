import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { WorkoutPlan } from '../types';
import { getTodayPlan, saveWorkoutRecord } from '../services/storage';
import { WorkoutCard } from '../components/WorkoutCard';

export const HomeScreen: React.FC = () => {
  const [currentPlan, setCurrentPlan] = useState<WorkoutPlan | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadPlan();
  }, []);

  const loadPlan = () => {
    const plan = getTodayPlan();
    setCurrentPlan(plan);
    setIsLoading(false);
  };

  const handleComplete = async () => {
    if (!currentPlan) return;

    Alert.alert(
      '完成训练',
      '确认完成今天的训练吗？',
      [
        { text: '取消', style: 'cancel' },
        {
          text: '确认',
          onPress: async () => {
            try {
              const record = {
                id: `record-${Date.now()}`,
                date: new Date().toISOString().split('T')[0],
                planId: currentPlan.id,
                planName: currentPlan.name,
                completedSets: currentPlan.exercises.reduce((sum, e) => sum + e.sets, 0),
                completedReps: currentPlan.exercises.reduce((sum, e) => sum + e.reps, 0),
                duration: 30, // 假设30分钟
                createdAt: Date.now(),
              };

              await saveWorkoutRecord(record);

              Alert.alert('🎉 训练完成！', '记录已保存，继续保持！');
            } catch (error) {
              Alert.alert('错误', '保存记录失败，请重试');
            }
          },
        },
      ]
    );
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>加载中...</Text>
      </View>
    );
  }

  if (!currentPlan) {
    return (
      <View style={styles.container}>
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>😴</Text>
          <Text style={styles.emptyTitle}>今天休息日</Text>
          <Text style={styles.emptySubtitle}>训练日：周一、周三、周五</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.title}>{currentPlan.name}</Text>
          <Text style={styles.subtitle}>
            {currentPlan.exercises.length} 个动作
          </Text>
        </View>

        <View style={styles.exerciseList}>
          {currentPlan.exercises.map((exercise) => (
            <WorkoutCard
              key={exercise.id}
              exercise={exercise}
              onPress={() => {
                // TODO: 显示视频演示
                Alert.alert('视频演示', '视频功能即将上线');
              }}
            />
          ))}
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.completeButton} onPress={handleComplete}>
        <Text style={styles.completeButtonText}>✓ 完成训练</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7F7',
  },
  scrollView: {
    flex: 1,
    padding: 16,
  },
  loadingText: {
    fontSize: 16,
    color: '#7F8C8D',
    textAlign: 'center',
    marginTop: 100,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#7F8C8D',
  },
  exerciseList: {
    marginBottom: 100,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#7F8C8D',
    textAlign: 'center',
  },
  completeButton: {
    position: 'absolute',
    bottom: 24,
    left: 16,
    right: 16,
    backgroundColor: '#FF6B6B',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  completeButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
});
