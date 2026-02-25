import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { WorkoutStats } from '../types';
import { calculateStats } from '../services/storage';

const { width } = Dimensions.get('window');

export const StatsScreen: React.FC = () => {
  const [stats, setStats] = useState<WorkoutStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    const data = await calculateStats();
    setStats(data);
    setIsLoading(false);
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>加载中...</Text>
      </View>
    );
  }

  if (!stats) {
    return null;
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>训练统计</Text>
      </View>

      {/* 成就卡片 */}
      <View style={styles.achievementCard}>
        <Text style={styles.achievementIcon}>🔥</Text>
        <Text style={styles.achievementValue}>{stats.streakDays}</Text>
        <Text style={styles.achievementLabel}>连续训练天数</Text>
      </View>

      {/* 统计卡片 */}
      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Text style={styles.statIcon}>💪</Text>
          <Text style={styles.statValue}>{stats.totalWorkouts}</Text>
          <Text style={styles.statLabel}>总训练次数</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statIcon}>📊</Text>
          <Text style={styles.statValue}>{stats.totalSets}</Text>
          <Text style={styles.statLabel}>总组数</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statIcon}>🎯</Text>
          <Text style={styles.statValue}>{stats.totalReps}</Text>
          <Text style={styles.statLabel}>总次数</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statIcon}>⏱️</Text>
          <Text style={styles.statValue}>{stats.totalWorkouts * 30}</Text>
          <Text style={styles.statLabel}>总时长(分钟)</Text>
        </View>
      </View>

      {/* 最近7天 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>最近7天</Text>
        <View style={styles.weeklyChart}>
          {stats.weeklyData.map((day, index) => (
            <View key={index} style={styles.dayColumn}>
              <View style={[styles.dayBar, { height: day.count * 40 + 20 }]}>
                <Text style={styles.dayCount}>{day.count}</Text>
              </View>
              <Text style={styles.dayLabel}>
                {new Date(day.date).toLocaleDateString('zh-CN', { weekday: 'short' })}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* 里程碑 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>里程碑</Text>
        <View style={styles.milestoneList}>
          <View style={[styles.milestone, stats.totalWorkouts >= 10 && styles.milestoneAchieved]}>
            <Text style={styles.milestoneIcon}>{stats.totalWorkouts >= 10 ? '✅' : '⭕'}</Text>
            <Text style={styles.milestoneText}>完成10次训练</Text>
          </View>
          <View style={[styles.milestone, stats.streakDays >= 7 && styles.milestoneAchieved]}>
            <Text style={styles.milestoneIcon}>{stats.streakDays >= 7 ? '✅' : '⭕'}</Text>
            <Text style={styles.milestoneText}>连续7天训练</Text>
          </View>
          <View style={[styles.milestone, stats.totalWorkouts >= 30 && styles.milestoneAchieved]}>
            <Text style={styles.milestoneIcon}>{stats.totalWorkouts >= 30 ? '✅' : '⭕'}</Text>
            <Text style={styles.milestoneText}>完成30次训练</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7F7',
  },
  header: {
    padding: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
  loadingText: {
    fontSize: 16,
    color: '#7F8C8D',
    textAlign: 'center',
    marginTop: 100,
  },
  achievementCard: {
    backgroundColor: '#FF6B6B',
    margin: 16,
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  achievementIcon: {
    fontSize: 48,
    marginBottom: 8,
  },
  achievementValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  achievementLabel: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 16,
    paddingTop: 0,
  },
  statCard: {
    width: (width - 48) / 2,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
    marginRight: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#7F8C8D',
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 16,
  },
  weeklyChart: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 120,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
  },
  dayColumn: {
    alignItems: 'center',
  },
  dayBar: {
    width: 32,
    backgroundColor: '#4ECDC4',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dayCount: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
  },
  dayLabel: {
    fontSize: 12,
    color: '#7F8C8D',
    marginTop: 8,
  },
  milestoneList: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
  },
  milestone: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ECF0F1',
  },
  milestoneAchieved: {
    backgroundColor: '#F0FDF4',
  },
  milestoneIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  milestoneText: {
    fontSize: 16,
    color: '#2C3E50',
  },
});
