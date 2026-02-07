export interface Activity {
  id: number
  name: string
  category: string
  date: string
  duration: number // minutes
  intensity: 'low' | 'medium' | 'high'
  description?: string
}

export type InactiveReason = 'rest' | 'illness' | 'vacation'

export interface DayRecord {
  date: string
  active: boolean
  activity?: Activity
  inactiveReason?: InactiveReason
}

export const activities: Activity[] = [
  { id: 1, name: 'Jogging', category: 'Cardio', date: '2026-02-07', duration: 35, intensity: 'medium', description: 'Morning run around the park' },
  { id: 2, name: 'Swimming', category: 'Cardio', date: '2026-02-06', duration: 45, intensity: 'high', description: 'Lap swimming at the pool' },
  { id: 3, name: 'Jogging', category: 'Cardio', date: '2026-02-05', duration: 40, intensity: 'medium' },
  { id: 4, name: 'Yoga', category: 'Flexibility', date: '2026-02-04', duration: 60, intensity: 'low', description: 'Vinyasa flow session' },
  { id: 5, name: 'Football', category: 'Sports', date: '2026-02-03', duration: 90, intensity: 'high', description: 'Weekend match with friends' },
  { id: 6, name: 'Jogging', category: 'Cardio', date: '2026-02-02', duration: 30, intensity: 'medium' },
  { id: 7, name: 'Football', category: 'Sports', date: '2026-02-01', duration: 90, intensity: 'high' },
  { id: 8, name: 'Cycling', category: 'Cardio', date: '2026-01-31', duration: 55, intensity: 'medium', description: 'Trail ride through the hills' },
  { id: 9, name: 'Yoga', category: 'Flexibility', date: '2026-01-30', duration: 45, intensity: 'low' },
  { id: 10, name: 'Jogging', category: 'Cardio', date: '2026-01-29', duration: 38, intensity: 'medium' },
  { id: 11, name: 'Football', category: 'Sports', date: '2026-01-28', duration: 85, intensity: 'high' },
  { id: 12, name: 'Swimming', category: 'Cardio', date: '2026-01-27', duration: 40, intensity: 'high' },
  { id: 13, name: 'Hiking', category: 'Outdoor', date: '2026-01-26', duration: 120, intensity: 'medium', description: 'Mountain trail with scenic views' },
  { id: 14, name: 'Jogging', category: 'Cardio', date: '2026-01-25', duration: 32, intensity: 'low' },
  { id: 15, name: 'Cycling', category: 'Cardio', date: '2026-01-24', duration: 50, intensity: 'medium' },
  { id: 16, name: 'Yoga', category: 'Flexibility', date: '2026-01-23', duration: 55, intensity: 'low' },
  { id: 17, name: 'Football', category: 'Sports', date: '2026-01-22', duration: 90, intensity: 'high' },
  { id: 18, name: 'Jogging', category: 'Cardio', date: '2026-01-21', duration: 42, intensity: 'high' },
  { id: 19, name: 'Swimming', category: 'Cardio', date: '2026-01-20', duration: 35, intensity: 'medium' },
  { id: 20, name: 'Hiking', category: 'Outdoor', date: '2026-01-19', duration: 150, intensity: 'high', description: 'Full day ridge hike' },
]

// Day-by-day record from Jan 19 to Feb 7 (20 days)
// Active days have an activity, inactive days have a reason
export const dayRecords: DayRecord[] = [
  { date: '2026-01-19', active: true, activity: activities[19] },
  { date: '2026-01-20', active: true, activity: activities[18] },
  { date: '2026-01-21', active: true, activity: activities[17] },
  { date: '2026-01-22', active: true, activity: activities[16] },
  { date: '2026-01-23', active: true, activity: activities[15] },
  { date: '2026-01-24', active: true, activity: activities[14] },
  { date: '2026-01-25', active: true, activity: activities[13] },
  { date: '2026-01-26', active: true, activity: activities[12] },
  { date: '2026-01-27', active: true, activity: activities[11] },
  { date: '2026-01-28', active: true, activity: activities[10] },
  { date: '2026-01-29', active: true, activity: activities[9] },
  { date: '2026-01-30', active: true, activity: activities[8] },
  { date: '2026-01-31', active: true, activity: activities[7] },
  { date: '2026-02-01', active: true, activity: activities[6] },
  { date: '2026-02-02', active: true, activity: activities[5] },
  { date: '2026-02-03', active: true, activity: activities[4] },
  { date: '2026-02-04', active: true, activity: activities[3] },
  { date: '2026-02-05', active: true, activity: activities[2] },
  { date: '2026-02-06', active: true, activity: activities[1] },
  { date: '2026-02-07', active: true, activity: activities[0] },
]

// Extended 30-day view with inactive days mixed in
export const extendedDayRecords: DayRecord[] = [
  { date: '2026-01-09', active: false, inactiveReason: 'rest' },
  { date: '2026-01-10', active: false, inactiveReason: 'rest' },
  { date: '2026-01-11', active: false, inactiveReason: 'illness' },
  { date: '2026-01-12', active: false, inactiveReason: 'illness' },
  { date: '2026-01-13', active: false, inactiveReason: 'illness' },
  { date: '2026-01-14', active: false, inactiveReason: 'vacation' },
  { date: '2026-01-15', active: false, inactiveReason: 'vacation' },
  { date: '2026-01-16', active: false, inactiveReason: 'vacation' },
  { date: '2026-01-17', active: false, inactiveReason: 'rest' },
  { date: '2026-01-18', active: false, inactiveReason: 'rest' },
  ...dayRecords,
]

// Precomputed: active vs inactive day counts for the 30-day range
export const activeVsInactive = [
  { name: 'Active', value: 20, color: '#10b981' },
  { name: 'Inactive', value: 10, color: '#3f3f46' },
]

// Inactive day breakdown
export const inactiveBreakdown = [
  { name: 'Rest', value: 4, color: '#71717a' },
  { name: 'Illness', value: 3, color: '#f59e0b' },
  { name: 'Vacation', value: 3, color: '#38bdf8' },
]

export const weeklyData = [
  { day: 'Mon', minutes: 35, activities: 1 },
  { day: 'Tue', minutes: 45, activities: 1 },
  { day: 'Wed', minutes: 40, activities: 1 },
  { day: 'Thu', minutes: 60, activities: 1 },
  { day: 'Fri', minutes: 90, activities: 1 },
  { day: 'Sat', minutes: 30, activities: 1 },
  { day: 'Sun', minutes: 90, activities: 1 },
]

export const monthlyTrend = [
  { week: 'W1', minutes: 320, count: 5 },
  { week: 'W2', minutes: 280, count: 4 },
  { week: 'W3', minutes: 410, count: 6 },
  { week: 'W4', minutes: 350, count: 5 },
]

export const activityDistribution = [
  { name: 'Jogging', value: 6, color: '#8b5cf6' },
  { name: 'Football', value: 4, color: '#f59e0b' },
  { name: 'Swimming', value: 3, color: '#06b6d4' },
  { name: 'Yoga', value: 3, color: '#10b981' },
  { name: 'Cycling', value: 2, color: '#f43f5e' },
  { name: 'Hiking', value: 2, color: '#8b5cf6' },
]

export const categoryDistribution = [
  { name: 'Cardio', value: 11, color: '#8b5cf6' },
  { name: 'Sports', value: 4, color: '#f59e0b' },
  { name: 'Flexibility', value: 3, color: '#10b981' },
  { name: 'Outdoor', value: 2, color: '#06b6d4' },
]

export const streakData = {
  current: 7,
  longest: 14,
  thisWeek: 7,
  thisMonth: 20,
}

export const hourlyActivity = [
  { hour: '6am', count: 3 },
  { hour: '7am', count: 5 },
  { hour: '8am', count: 2 },
  { hour: '9am', count: 1 },
  { hour: '10am', count: 2 },
  { hour: '11am', count: 1 },
  { hour: '12pm', count: 0 },
  { hour: '1pm', count: 1 },
  { hour: '2pm', count: 0 },
  { hour: '3pm', count: 1 },
  { hour: '4pm', count: 2 },
  { hour: '5pm', count: 4 },
  { hour: '6pm', count: 6 },
  { hour: '7pm', count: 3 },
  { hour: '8pm', count: 1 },
]
