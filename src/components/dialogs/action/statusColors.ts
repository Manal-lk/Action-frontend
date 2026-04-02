// Status color mapping based on column name
export const getStatusColor = (statusName: string): string => {
  const normalized = statusName.toLowerCase().trim();
  
  // Common status colors
  const colorMap: Record<string, string> = {
    "to do": "#94A3B8",
    "todo": "#94A3B8",
    "doing": "#5b45ff",
    "in progress": "#5b45ff",
    "review": "#F59E0B",
    "in review": "#F59E0B",
    "done": "#10B981",
    "completed": "#10B981",
  };
  
  return colorMap[normalized] || "#5b45ff"; // Default to blue/doing color
};

// Get light background color for status (when selected)
export const getStatusBgColor = (statusName: string): string => {
  const normalized = statusName.toLowerCase().trim();
  
  const bgColorMap: Record<string, string> = {
    "to do": "#F1F5F9",
    "todo": "#F1F5F9",
    "doing": "#F4F4FA",
    "in progress": "#F4F4FA",
    "review": "#FEF3E2",
    "in review": "#FEF3E2",
    "done": "#ECFDF5",
    "completed": "#ECFDF5",
  };
  
  return bgColorMap[normalized] || "#F4F4FA";
};

// Priority color mapping based on priority label
export const getPriorityColor = (priorityLabel: string): string => {
  const normalized = priorityLabel.toLowerCase().trim();
  
  // Common priority colors
  const colorMap: Record<string, string> = {
    "high": "#EF4444",
    "urgent": "#EF4444",
    "medium": "#F59E0B",
    "normal": "#F59E0B",
    "low": "#10B981",
  };
  
  return colorMap[normalized] || "#F59E0B"; // Default to orange/medium color
};

// Get light background color for priority (when selected)
export const getPriorityBgColor = (priorityLabel: string): string => {
  const normalized = priorityLabel.toLowerCase().trim();
  
  const bgColorMap: Record<string, string> = {
    "high": "#FEE2E2",
    "urgent": "#FEE2E2",
    "medium": "#FEF3E2",
    "normal": "#FEF3E2",
    "low": "#ECFDF5",
  };
  
  return bgColorMap[normalized] || "#FEF3E2";
};
