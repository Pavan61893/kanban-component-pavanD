export const getInitials = (name: string) => {
  return name.split(' ').map(p=>p[0]).join('').slice(0,2).toUpperCase();
};
export const isOverdue = (due?: Date) => {
  if (!due) return false;
  return new Date() > new Date(due);
};
