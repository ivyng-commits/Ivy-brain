import { create } from 'zustand';
import {
  goals as seedGoals,
  projects as seedProjects,
  tasks as seedTasks,
  transcripts as seedTranscripts,
  docs as seedDocs,
  teamMembers as seedTeamMembers,
  activityFeed as seedActivity,
  slackMessages as seedSlack,
  calEvents as seedCalEvents,
  voiceMemos as seedVoiceMemos,
} from '../data/seed';
import { uid } from '../utils/helpers';

const useStore = create((set, get) => ({
  // ── Data ──
  goals: [...seedGoals],
  projects: [...seedProjects],
  tasks: [...seedTasks],
  transcripts: [...seedTranscripts],
  docs: [...seedDocs],
  teamMembers: [...seedTeamMembers],
  activityFeed: [...seedActivity],
  slackMessages: [...seedSlack],
  calEvents: [...seedCalEvents],
  voiceMemos: [...seedVoiceMemos],

  // ── Navigation ──
  page: 'home',
  selectedGoalId: null,
  selectedProjectId: null,
  currentView: 'kanban',

  // ── Detail panel ──
  detailTask: null,
  detailTranscript: null,
  detailMember: null,

  // ── Modal open state ──
  modalTask: false,
  modalProject: false,
  modalGoal: false,
  modalTranscript: false,
  modalInvite: false,

  // ── Toast ──
  toastMsg: '',
  toastIcon: '✅',
  toastVisible: false,

  // ── Navigation actions ──
  setPage: (page) => set({
    page,
    selectedGoalId: null,
    selectedProjectId: null,
    detailTask: null,
    detailTranscript: null,
    detailMember: null,
  }),

  setSelectedGoal: (goalId) => set({
    selectedGoalId: goalId,
    selectedProjectId: null,
    page: 'goal',
    detailTask: null,
    detailTranscript: null,
    detailMember: null,
  }),

  setSelectedProject: (projectId) => {
    const project = get().projects.find(p => p.id === projectId);
    set({
      selectedProjectId: projectId,
      selectedGoalId: project ? project.goalId : null,
      page: 'project',
      currentView: 'kanban',
      detailTask: null,
      detailTranscript: null,
      detailMember: null,
    });
  },

  setView: (view) => set({ currentView: view }),

  // ── Detail panel actions ──
  openTaskDetail: (taskId) => set({
    detailTask: taskId,
    detailTranscript: null,
    detailMember: null,
  }),

  openTranscriptDetail: (transcriptId) => set({
    detailTranscript: transcriptId,
    detailTask: null,
    detailMember: null,
  }),

  openMemberDetail: (memberId) => set({
    detailMember: memberId,
    detailTask: null,
    detailTranscript: null,
  }),

  closeDetail: () => set({ detailTask: null, detailTranscript: null, detailMember: null }),

  // ── Modal actions ──
  openModal: (name) => set({ [name]: true }),
  closeModal: (name) => set({ [name]: false }),

  // ── Data actions ──
  addGoal: (goal) => set(s => ({ goals: [...s.goals, { id: uid(), ...goal }] })),

  addProject: (project) => set(s => ({
    projects: [...s.projects, { id: uid(), ...project }],
  })),

  addTask: (task) => {
    const newTask = { id: uid(), status: 'Not started', ...task };
    set(s => ({
      tasks: [...s.tasks, newTask],
      activityFeed: [
        { id: uid(), userId: 'u1', action: 'created task', target: newTask.title, targetType: 'task', projectId: newTask.projectId, time: 'just now' },
        ...s.activityFeed,
      ],
    }));
    return newTask;
  },

  updateTask: (taskId, updates) => set(s => ({
    tasks: s.tasks.map(t => t.id === taskId ? { ...t, ...updates } : t),
  })),

  deleteTask: (taskId) => set(s => ({
    tasks: s.tasks.filter(t => t.id !== taskId),
    detailTask: s.detailTask === taskId ? null : s.detailTask,
  })),

  updateTaskStatus: (taskId, newStatus) => set(s => ({
    tasks: s.tasks.map(t => t.id === taskId ? { ...t, status: newStatus } : t),
  })),

  addTranscript: (transcript) => set(s => ({
    transcripts: [...s.transcripts, { id: uid(), ...transcript }],
  })),

  addDoc: (doc) => set(s => ({
    docs: [...s.docs, { id: uid(), ...doc }],
  })),

  addTeamMember: (member) => set(s => ({
    teamMembers: [...s.teamMembers, { id: uid(), presence: 'offline', ...member }],
  })),

  updateMemberRole: (memberId, role) => set(s => ({
    teamMembers: s.teamMembers.map(m => m.id === memberId ? { ...m, role } : m),
  })),

  convertSlackMessage: (messageId) => {
    const s = get();
    const msg = s.slackMessages.find(m => m.id === messageId);
    if (!msg) return;
    const newTask = {
      id: uid(),
      projectId: msg.suggestedProject,
      title: msg.suggestedTask,
      assignee: 'Ivy Ng',
      due: '2026-05-22',
      status: 'Not started',
      priority: 'Medium',
      effort: 'Average',
      source: 'slack',
    };
    set(s2 => ({
      tasks: [...s2.tasks, newTask],
      slackMessages: s2.slackMessages.map(m => m.id === messageId ? { ...m, converted: true } : m),
      activityFeed: [
        { id: uid(), userId: 'u1', action: 'created task from Slack', target: newTask.title, targetType: 'task', projectId: newTask.projectId, time: 'just now' },
        ...s2.activityFeed,
      ],
    }));
  },

  dismissSlackMessage: (messageId) => set(s => ({
    slackMessages: s.slackMessages.map(m => m.id === messageId ? { ...m, converted: true } : m),
  })),

  assignCalEvent: (eventId, projectId) => set(s => ({
    calEvents: s.calEvents.map(e => e.id === eventId ? { ...e, assignedProject: projectId } : e),
  })),

  unassignCalEvent: (eventId) => set(s => ({
    calEvents: s.calEvents.map(e => e.id === eventId ? { ...e, assignedProject: null } : e),
  })),

  dismissCalEvent: (eventId) => set(s => ({
    calEvents: s.calEvents.map(e => e.id === eventId ? { ...e, suggestedProject: null, matchScore: 0 } : e),
  })),

  addVoiceMemo: (memo) => set(s => ({
    voiceMemos: [{ id: uid(), ...memo }, ...s.voiceMemos],
  })),

  updateVoiceMemo: (memoId, updates) => set(s => ({
    voiceMemos: s.voiceMemos.map(v => v.id === memoId ? { ...v, ...updates } : v),
  })),

  addActivity: (activity) => set(s => ({
    activityFeed: [{ id: uid(), ...activity }, ...s.activityFeed],
  })),

  // ── Toast ──
  showToast: (msg, icon = '✅') => {
    set({ toastMsg: msg, toastIcon: icon, toastVisible: true });
    setTimeout(() => set({ toastVisible: false }), 3200);
  },
}));

export default useStore;
