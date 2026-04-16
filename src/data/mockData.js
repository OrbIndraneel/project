export const MOCK_USER = {
  id: "u1",
  name: "Primary Volunteer",
  role: "volunteer",
  points: 1250,
  completedTasks: 8,
  trustScore: 92,
  badges: ["Fast Responder", "Medical Specialist", "First Deployment"],
  coordinates: { lat: 40.7128, lng: -74.0060 },
  address: "100 Relief Avenue, Metropolis Central",
  contact: "+1 (555) 010-0000",
  skills: ["First Aid", "Logistics", "Water Search"],
  isVerified: true
};

export const MOCK_TASKS = [
  {
    id: "t1",
    title: "Supply Distribution at Sector C",
    description: "Assist in organizing and distributing disaster relief packages to assigned zones.",
    type: "normal",
    status: "available",
    location: { name: "Sector C Logistics Hub", lat: 40.7138, lng: -74.0050 },
    requiredSkills: ["Logistics", "Communication"],
    tags: ["#Relief", "#Logistics"],
    volunteersNeeded: 5,
    volunteersAssigned: 2,
    points: 100,
    distance: "1.2",
    match: 85,
    images: [],
    assignedVolunteers: ["v1", "v2"],
    createdAt: new Date().toISOString()
  },
  {
    id: "t2",
    title: "High-Priority Evacuation Assist",
    description: "Critical response: Support regional emergency services with civilian evacuation protocols.",
    type: "emergency",
    status: "in-progress",
    location: { name: "District 9 Evac Zone", lat: 40.7200, lng: -74.0100 },
    requiredSkills: ["First Aid", "Search & Rescue"],
    tags: ["#Emergency", "#Rescue"],
    volunteersNeeded: 10,
    volunteersAssigned: 10,
    points: 500,
    distance: "4.5",
    match: 95,
    images: [],
    assignedVolunteers: ["u1", "v3", "v4"],
    createdAt: new Date(Date.now() - 3600000).toISOString()
  },
  {
    id: "t3",
    title: "Medical Camp Setup",
    description: "Set up tents and organize medical supplies.",
    type: "normal",
    status: "accepted",
    location: { name: "Community Center", lat: 40.7110, lng: -74.0080 },
    requiredSkills: ["Logistics", "Heavy Lifting"],
    tags: ["#Medical", "#Logistics"],
    volunteersNeeded: 3,
    volunteersAssigned: 3,
    points: 150,
    distance: "0.8",
    match: 100,
    images: [],
    assignedVolunteers: ["u1"],
    createdAt: new Date(Date.now() - 86400000).toISOString()
  }
];

export const MOCK_ALERTS = [
  {
    id: "a1",
    title: "Major Earthquake reported in Region 4",
    description: "All available volunteers holding medical or rescue skills please report immediately.",
    type: "emergency",
    timestamp: "2 mins ago",
    read: false
  },
  {
    id: "a2",
    title: "New Task: Shelter Assembly",
    description: "A nearby normal task matches your skills.",
    type: "opportunity",
    timestamp: "1 hour ago",
    read: false
  }
];

export const AVAILABLE_SKILLS = [
  "Medical First Aid",
  "Search & Rescue",
  "Heavy Lifting",
  "Logistics",
  "Crisis Counseling",
  "Swimming",
  "Driving",
  "Communication",
  "Cooking"
];

export const MOCK_LEADERBOARD = [
  { id: "l1", name: "Volunteer A", points: 2850, trustScore: 98, badges: ["First Aid", "Quick Responder"] },
  { id: "l2", name: "Volunteer B", points: 2450, trustScore: 95, badges: ["Crisis Master"] },
  { id: "l3", name: "Volunteer C", points: 2100, trustScore: 92, badges: ["Logistics", "Team Lead"] },
  { id: "l4", name: "Volunteer D", points: 1950, trustScore: 94, badges: [] },
  { id: "l5", name: "Volunteer E", points: 1800, trustScore: 99, badges: ["Reliability"] },
  { id: "l6", name: "Volunteer F", points: 1650, trustScore: 90, badges: ["Medical"] },
  { id: "l7", name: "Volunteer G", points: 1500, trustScore: 88, badges: [] },
];
