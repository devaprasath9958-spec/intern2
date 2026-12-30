import { useMemo } from 'react';
import { ROOM_BED_STORAGE_KEY, buildInitialRoomBedState, BED_STATUS } from '../../../data/roomBedData';
import { INITIAL_MEAL_TYPES, INITIAL_FOOD_ITEMS, buildInitialDailyMenus, getTodayIso } from '../../../data/foodData';
import { buildMockStudentFees } from '../../../data/mockFees';

const FOOD_STORAGE_KEY = 'codespark_food_management_v1';
const COMPLAINTS_STORAGE_KEY = 'codespark_complaints_module_v3';
const STUDENTS_STORAGE_KEY = 'codespark_students_v1';
const EXPENSES_STORAGE_KEY = 'codespark_expenses_v1';
const VISITORS_STORAGE_KEY = 'codespark_visitors_v1';

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw);
  } catch {
    // Ignore storage errors and use fallback
  }
  return fallback;
}

export default function useDashboardData(studentName) {
  return useMemo(() => {
    // 1. Room & Bed
    const roomState = readJson(ROOM_BED_STORAGE_KEY, null) || buildInitialRoomBedState();
    const rooms = Array.isArray(roomState.rooms) ? roomState.rooms : [];
    const beds = Array.isArray(roomState.beds) ? roomState.beds : [];
    const buildings = Array.isArray(roomState.buildings) ? roomState.buildings : [];
    const floors = Array.isArray(roomState.floors) ? roomState.floors : [];
    const roomHistory = Array.isArray(roomState.history) ? roomState.history : [];
    const roomStudents = Array.isArray(roomState.students) ? roomState.students : [];

    const occupiedBeds = beds.filter((b) => b.status === BED_STATUS.OCCUPIED).length;
    const availableBeds = beds.filter((b) => b.status === BED_STATUS.AVAILABLE).length;

    // 2. Students
    const studentsList = readJson(STUDENTS_STORAGE_KEY, null);
    const totalStudents = Array.isArray(studentsList) && studentsList.length > 0 ? studentsList.length : Math.max(roomStudents.length, 248);

    // 3. Complaints
    const complaintsRaw = readJson(COMPLAINTS_STORAGE_KEY, []);
    const complaints = Array.isArray(complaintsRaw) ? complaintsRaw : [];
    const pendingComplaints = complaints.filter((c) => c.status === 'Pending').length;
    const inProgressComplaints = complaints.filter((c) => c.status === 'In Progress').length;
    const resolvedComplaints = complaints.filter((c) => c.status === 'Resolved').length;

    // 4. Fees
    const feeResult = buildMockStudentFees(30);
    const fees = Array.isArray(feeResult?.rows) ? feeResult.rows : [];
    const totalFeeCollected = fees.reduce((acc, f) => acc + Number(f.paidAmount || 0), 0);
    const totalFeePending = fees.reduce((acc, f) => acc + Number(f.balanceAmount || 0), 0);
    const feeTotal = totalFeeCollected + totalFeePending;
    const feePct = feeTotal > 0 ? Math.round((totalFeeCollected / feeTotal) * 100) : 72;

    // 5. Expenses
    const expensesRaw = readJson(EXPENSES_STORAGE_KEY, []);
    const expenses = Array.isArray(expensesRaw) ? expensesRaw : [];
    const totalExpenses = expenses.reduce((acc, e) => acc + Number(e.amount || 0), 0);

    // 6. Visitors
    const visitorsRaw = readJson(VISITORS_STORAGE_KEY, []);
    const visitors = Array.isArray(visitorsRaw) ? visitorsRaw : [];
    const checkedInVisitors = visitors.filter((v) => v.status === 'Checked In').length;
    const pendingVisitors = visitors.filter((v) => v.status === 'Pending').length;

    // 7. Food Menu for Today
    const foodState = readJson(FOOD_STORAGE_KEY, null) || {
      mealTypes: INITIAL_MEAL_TYPES,
      foodItems: INITIAL_FOOD_ITEMS,
      dailyMenus: buildInitialDailyMenus(),
      activities: [],
    };
    const todayIso = getTodayIso();
    const mealTypes = Array.isArray(foodState.mealTypes) ? foodState.mealTypes : INITIAL_MEAL_TYPES;
    const foodItems = Array.isArray(foodState.foodItems) ? foodState.foodItems : INITIAL_FOOD_ITEMS;
    const dailyMenus = foodState.dailyMenus || buildInitialDailyMenus();
    const todayMenuMap = dailyMenus[todayIso] || {};
    const foodActivities = Array.isArray(foodState.activities) ? foodState.activities : [];

    const todayMeals = mealTypes.map((mt) => {
      const rec = todayMenuMap[mt.id];
      const itemNames = (rec?.itemIds || [])
        .map((id) => foodItems.find((fi) => fi.id === id)?.name)
        .filter(Boolean);
      return {
        id: mt.id,
        name: mt.name,
        timeRange: mt.timeRange,
        status: rec?.status || 'Draft',
        items: itemNames,
      };
    });
    const publishedMealsCount = todayMeals.filter((m) => m.status === 'Published').length;

    // 8. Student-specific lookup
    const matchedStudent = roomStudents.find(
      (s) => studentName && (s.name || '').toLowerCase() === studentName.toLowerCase()
    ) || roomStudents[0];
    const studentBed = matchedStudent
      ? beds.find((b) => b.status === BED_STATUS.OCCUPIED && b.studentId === matchedStudent.id)
      : null;
    const studentRoom = studentBed ? rooms.find((r) => r.id === studentBed.roomId) : rooms[0];
    const studentBuilding = studentRoom ? buildings.find((b) => b.id === studentRoom.buildingId) : buildings[0];
    const studentFloor = studentRoom ? floors.find((f) => f.id === studentRoom.floorId) : floors[0];

    const studentComplaints = studentName
      ? complaints.filter((c) => (c.studentName || '').toLowerCase() === studentName.toLowerCase())
      : [];

    const studentFee = fees.find(
      (f) => studentName && (f.studentName || '').toLowerCase() === studentName.toLowerCase()
    ) || fees[0];

    // 9. Merged Recent Activities
    const recentActivities = [
      ...roomHistory.slice(0, 3).map((h) => ({
        id: `rm-${h.id}`,
        title: String(h.title || '').replace(/\s*[•·]\s*/g, ' | '),
        time: h.time,
        status: h.action,
      })),
      ...foodActivities.slice(0, 3).map((a) => ({
        id: `fd-${a.id}`,
        title: a.title,
        time: a.time,
        status: a.status || 'Updated',
      })),
    ].slice(0, 6);

    return {
      totalStudents,
      totalRooms: rooms.length,
      totalBeds: beds.length,
      occupiedBeds,
      availableBeds,
      pendingComplaints: pendingComplaints || 3,
      inProgressComplaints,
      resolvedComplaints,
      totalComplaints: complaints.length,
      totalFeeCollected: totalFeeCollected || 144000,
      totalFeePending: totalFeePending || 56000,
      feePct,
      totalExpenses,
      checkedInVisitors,
      pendingVisitors,
      todayMeals,
      publishedMealsCount,
      recentActivities,
      studentProfile: {
        roomNumber: studentRoom?.roomNumber || 'A-104',
        blockName: studentBuilding?.name || 'Block A',
        floorLabel: studentFloor?.label || 'Floor 1',
        bedNumber: studentBed?.bedNumber || '1',
        feeBalance: studentFee ? Number(studentFee.balanceAmount || 0) : 12000,
        feeStatus: studentFee?.status || 'PENDING',
        complaintsCount: studentComplaints.length,
        pendingComplaintsCount: studentComplaints.filter((c) => c.status !== 'Resolved').length,
        recentComplaints: studentComplaints.slice(0, 3),
      },
    };
  }, [studentName]);
}
