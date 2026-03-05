/**
 * Fake / placeholder data for the app (no network calls).
 */

export const FAKE_CHAT_MESSAGES = [
  { id: 1, role: 'user', text: "I've been feeling more anxious lately.", sharedWithTherapist: false },
  { id: 2, role: 'assistant', text: "Thanks for sharing — I hear you. Anxiety can feel overwhelming. Would you like to talk about what's triggering it?", sharedWithTherapist: true },
  { id: 3, role: 'user', text: 'Work has been really stressful.', sharedWithTherapist: false },
  { id: 4, role: 'assistant', text: "Work stress is common. Have you tried any grounding exercises when you feel it building?", sharedWithTherapist: false },
  { id: 5, role: 'user', text: 'I tried the breathing one you suggested.', sharedWithTherapist: false },
  { id: 6, role: 'assistant', text: "That's great! How did it feel? Consistency often helps.", sharedWithTherapist: false },
]

/** Predefined tags for conversation history */
export const CONVERSATION_TAGS = ['General', 'Anxiety', 'Sleep', 'Relationships', 'Grief', 'Work', 'Other']

export const FAKE_RESOURCES = [
  { id: 1, title: 'Breathing Techniques for Anxiety', summary: 'Step-by-step guided breathing exercises for immediate relief.', tag: 'Coping', link: '#', verified: true },
  { id: 2, title: 'Sleep Hygiene Checklist', summary: 'Evidence-based tips for better sleep.', tag: 'Sleep', link: '#', verified: true },
  { id: 3, title: 'Understanding CBT', summary: 'Introduction to cognitive behavioral therapy concepts.', tag: 'Therapy', link: '#', verified: false },
  { id: 4, title: 'Mindfulness Meditations', summary: '5–15 minute audio sessions for daily practice.', tag: 'Mindfulness', link: '#', verified: true },
  { id: 5, title: 'Crisis Helplines', summary: '24/7 support numbers for when you need immediate help.', tag: 'Crisis', link: '#', verified: true },
]

export const FAKE_GROUPS = [
  { id: 1, name: 'Anxiety Support', desc: 'A safe space to share and learn coping strategies.', members: 42, tag: '#anxiety', joined: false },
  { id: 2, name: 'Grief & Loss', desc: 'Support for those navigating loss.', members: 28, tag: '#grief', joined: false },
  { id: 3, name: 'Daily Check-ins', desc: 'Light morning check-ins to start the day grounded.', members: 67, tag: '#wellness', joined: true },
  { id: 4, name: 'Mindfulness Circle', desc: 'Guided practices and discussions.', members: 35, tag: '#mindfulness', joined: false },
]

export const FAKE_GROUP_CHAT = [
  { id: 1, user: 'Sarah', text: 'Good morning everyone. Slept better last night.' },
  { id: 2, user: 'Alex', text: 'Glad to hear it! I tried the sleep tips from last week.' },
]

export const FAKE_THERAPISTS = [
  { id: 1, name: 'Dr. Maya Chen', license: 'LMFT', contact: 'maya.chen@example.com', mcp_id: 'mcp-001' },
  { id: 2, name: 'James Rivera, LCSW', license: 'LCSW', contact: 'j.rivera@example.com', mcp_id: 'mcp-002' },
  { id: 3, name: 'Dr. Aisha Patel', license: 'PhD, PsyD', contact: 'a.patel@example.com', mcp_id: 'mcp-003' },
]

export const FAKE_ADMIN_RESOURCES = [
  { id: 1, title: 'Breathing Techniques', category: 'Coping' },
  { id: 2, title: 'Sleep Checklist', category: 'Sleep' },
  { id: 3, title: 'CBT Intro', category: 'Therapy' },
]

export const TABS = [
  { id: 'journal', path: '/journal', label: 'Daily Journal' },
  { id: 'chatbot', path: '/chat', label: 'Chatbot' },
  { id: 'resources', path: '/resources', label: 'Resources' },
  { id: 'groups', path: '/groups', label: 'Groups', badge: 1 },
]
