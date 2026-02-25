import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export const SettingsScreen: React.FC = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>设置</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>关于</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.label}>版本</Text>
            <Text style={styles.value}>1.0.0</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>开发者</Text>
            <Text style={styles.value}>Kevin</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>训练计划</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.label}>周一</Text>
            <Text style={styles.value}>训练A</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>周三</Text>
            <Text style={styles.value}>训练B</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>周五</Text>
            <Text style={styles.value}>训练C</Text>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>💪 俄挺训练助手</Text>
        <Text style={styles.footerSubtext}>2026年完成俄挺目标</Text>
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
  section: {
    padding: 16,
    paddingTop: 0,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ECF0F1',
  },
  label: {
    fontSize: 16,
    color: '#2C3E50',
  },
  value: {
    fontSize: 16,
    color: '#7F8C8D',
  },
  footer: {
    padding: 32,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 8,
  },
  footerSubtext: {
    fontSize: 14,
    color: '#7F8C8D',
  },
});
