export type IconCategory =
  | "AI / Core"
  | "SaaS / Dashboard"
  | "Security"
  | "Data / Business";

export interface IconDef {
  id: string;
  name: string;
  category: IconCategory;
  isCompleted: boolean;
}

export const ICON_REGISTRY: IconDef[] = [
  // AI / Core Pack
  {
    id: "chatbot",
    name: "1. AI Chatbot Assistant",
    category: "AI / Core",
    isCompleted: true,
  },
  {
    id: "robot-head",
    name: "2. Robot Head",
    category: "AI / Core",
    isCompleted: true,
  },
  {
    id: "neural-net",
    name: "3. Neural Network",
    category: "AI / Core",
    isCompleted: true,
  },
  {
    id: "ai-brain",
    name: "4. AI Brain CPU",
    category: "AI / Core",
    isCompleted: true,
  },
  {
    id: "ai-chip",
    name: "5. AI Chip",
    category: "AI / Core",
    isCompleted: true,
  },
  {
    id: "ml-flow",
    name: "6. Machine Learning Flow",
    category: "AI / Core",
    isCompleted: true,
  },
  {
    id: "sync-data",
    name: "7. Sync Data",
    category: "AI / Core",
    isCompleted: true,
  },
  {
    id: "automation-gear",
    name: "8. Automation Gear",
    category: "AI / Core",
    isCompleted: true,
  },
  {
    id: "voice-assistant",
    name: "9. Voice Assistant",
    category: "AI / Core",
    isCompleted: true,
  },
  {
    id: "ai-cloud",
    name: "10. AI Cloud Model",
    category: "AI / Core",
    isCompleted: true,
  },

  // SaaS / Dashboard Pack
  {
    id: "analytics",
    name: "11. Analytics Dashboard",
    category: "SaaS / Dashboard",
    isCompleted: true,
  },
  {
    id: "user-profile",
    name: "12. User Profile",
    category: "SaaS / Dashboard",
    isCompleted: true,
  },
  {
    id: "notification-bell",
    name: "13. Notification Bell",
    category: "SaaS / Dashboard",
    isCompleted: true,
  },
  {
    id: "sliders-control",
    name: "14. Sliders Control",
    category: "SaaS / Dashboard",
    isCompleted: true,
  },
  {
    id: "widget-card",
    name: "15. Widget Card",
    category: "SaaS / Dashboard",
    isCompleted: true,
  },
  {
    id: "calendar",
    name: "16. Calendar",
    category: "SaaS / Dashboard",
    isCompleted: true,
  },
  {
    id: "email-inbox",
    name: "17. Email Inbox",
    category: "SaaS / Dashboard",
    isCompleted: true,
  },
  {
    id: "team-collaboration",
    name: "18. Team Collaboration",
    category: "SaaS / Dashboard",
    isCompleted: true,
  },
  {
    id: "task-checklist",
    name: "19. Task Checklist",
    category: "SaaS / Dashboard",
    isCompleted: true,
  },
  {
    id: "file-upload",
    name: "20. File Upload",
    category: "SaaS / Dashboard",
    isCompleted: true,
  },

  // Security Pack
  {
    id: "secure-shield",
    name: "21. Secure Shield",
    category: "Security",
    isCompleted: true,
  },
  {
    id: "lock-system",
    name: "22. Lock System",
    category: "Security",
    isCompleted: true,
  },
  {
    id: "password-key",
    name: "23. Password Key",
    category: "Security",
    isCompleted: true,
  },
  {
    id: "firewall",
    name: "24. Firewall",
    category: "Security",
    isCompleted: true,
  },
  {
    id: "encrypted-folder",
    name: "25. Encrypted Folder",
    category: "Security",
    isCompleted: true,
  },

  // Data / Business Pack
  {
    id: "bar-chart",
    name: "26. Bar Chart",
    category: "Data / Business",
    isCompleted: true,
  },
  {
    id: "pie-chart",
    name: "27. Pie Chart",
    category: "Data / Business",
    isCompleted: true,
  },
  {
    id: "growth-arrow",
    name: "28. Growth Arrow",
    category: "Data / Business",
    isCompleted: true,
  },
  {
    id: "database",
    name: "29. Database",
    category: "Data / Business",
    isCompleted: true,
  },
  {
    id: "server-node",
    name: "30. Server Node",
    category: "Data / Business",
    isCompleted: true,
  },
];
