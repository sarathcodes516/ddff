import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { ArrowLeft, Droplets, Clock, Bell, Plus, Edit3 } from 'lucide-react-native';
import { router } from 'expo-router';

interface IrrigationSchedule {
  id: string;
  cropName: string;
  fieldName: string;
  time: string;
  frequency: string;
  isActive: boolean;
  nextIrrigation: Date;
}

const mockSchedules: IrrigationSchedule[] = [
  {
    id: '1',
    cropName: 'Rice',
    fieldName: 'Field A',
    time: '06:00 AM',
    frequency: 'Daily',
    isActive: true,
    nextIrrigation: new Date(Date.now() + 24 * 60 * 60 * 1000),
  },
  {
    id: '2',
    cropName: 'Coconut',
    fieldName: 'Field B',
    time: '05:30 PM',
    frequency: 'Every 3 days',
    isActive: true,
    nextIrrigation: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: '3',
    cropName: 'Pepper',
    fieldName: 'Field C',
    time: '07:00 AM',
    frequency: 'Weekly',
    isActive: false,
    nextIrrigation: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
  },
];

export default function IrrigationScreen() {
  const [schedules, setSchedules] = useState<IrrigationSchedule[]>(mockSchedules);

  const toggleSchedule = (id: string) => {
    setSchedules(prev =>
      prev.map(schedule =>
        schedule.id === id
          ? { ...schedule, isActive: !schedule.isActive }
          : schedule
      )
    );
  };

  const addNewSchedule = () => {
    Alert.alert(
      'Add New Schedule',
      'This feature will allow you to create new irrigation schedules.',
      [{ text: 'OK' }]
    );
  };

  const editSchedule = (id: string) => {
    Alert.alert(
      'Edit Schedule',
      'This feature will allow you to modify existing irrigation schedules.',
      [{ text: 'OK' }]
    );
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  };

  const getTimeUntilNext = (nextDate: Date) => {
    const now = new Date();
    const diff = nextDate.getTime() - now.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (hours < 24) {
      return `in ${hours} hours`;
    } else {
      const days = Math.floor(hours / 24);
      return `in ${days} day${days > 1 ? 's' : ''}`;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={24} color="#2D5016" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Irrigation Reminders</Text>
        <TouchableOpacity onPress={addNewSchedule} style={styles.addButton}>
          <Plus size={24} color="#4A7C2A" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <Droplets size={24} color="#4A7C2A" />
            <Text style={styles.summaryTitle}>Today's Schedule</Text>
          </View>
          <Text style={styles.summaryText}>
            {schedules.filter(s => s.isActive).length} active reminders
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Irrigation Schedules</Text>

        {schedules.map((schedule) => (
          <View key={schedule.id} style={styles.scheduleCard}>
            <View style={styles.cardHeader}>
              <View style={styles.cropInfo}>
                <Text style={styles.cropName}>{schedule.cropName}</Text>
                <Text style={styles.fieldName}>{schedule.fieldName}</Text>
              </View>
              <View style={styles.cardActions}>
                <TouchableOpacity
                  onPress={() => editSchedule(schedule.id)}
                  style={styles.editButton}
                >
                  <Edit3 size={16} color="#666666" />
                </TouchableOpacity>
                <Switch
                  value={schedule.isActive}
                  onValueChange={() => toggleSchedule(schedule.id)}
                  trackColor={{ false: '#CCCCCC', true: '#4A7C2A80' }}
                  thumbColor={schedule.isActive ? '#4A7C2A' : '#FFFFFF'}
                />
              </View>
            </View>

            <View style={styles.scheduleDetails}>
              <View style={styles.detailRow}>
                <Clock size={16} color="#666666" />
                <Text style={styles.detailText}>{schedule.time}</Text>
              </View>
              <View style={styles.detailRow}>
                <Bell size={16} color="#666666" />
                <Text style={styles.detailText}>{schedule.frequency}</Text>
              </View>
            </View>

            {schedule.isActive && (
              <View style={styles.nextIrrigation}>
                <Text style={styles.nextText}>
                  Next: {formatDate(schedule.nextIrrigation)} {getTimeUntilNext(schedule.nextIrrigation)}
                </Text>
              </View>
            )}
          </View>
        ))}

        <TouchableOpacity style={styles.addScheduleButton} onPress={addNewSchedule}>
          <Plus size={20} color="#4A7C2A" />
          <Text style={styles.addScheduleText}>Add New Schedule</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D5016',
  },
  addButton: {
    padding: 8,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginVertical: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D5016',
    marginLeft: 12,
  },
  summaryText: {
    fontSize: 14,
    color: '#666666',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D5016',
    marginBottom: 12,
  },
  scheduleCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cropInfo: {
    flex: 1,
  },
  cropName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D5016',
  },
  fieldName: {
    fontSize: 14,
    color: '#666666',
    marginTop: 2,
  },
  cardActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  editButton: {
    padding: 8,
    marginRight: 8,
  },
  scheduleDetails: {
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  detailText: {
    fontSize: 14,
    color: '#666666',
    marginLeft: 8,
  },
  nextIrrigation: {
    backgroundColor: '#F0F8E8',
    borderRadius: 8,
    padding: 8,
  },
  nextText: {
    fontSize: 12,
    color: '#4A7C2A',
    fontWeight: '500',
  },
  addScheduleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginVertical: 16,
    borderWidth: 2,
    borderColor: '#4A7C2A',
    borderStyle: 'dashed',
  },
  addScheduleText: {
    fontSize: 16,
    color: '#4A7C2A',
    fontWeight: '500',
    marginLeft: 8,
  },
});