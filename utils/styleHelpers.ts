export const getPriorityColor = (
  priority: 'low' | 'medium' | 'high'
): {
  bg: string;
  border: string;
  text: string;
  button: string;
  buttonActive: string;
} => {
  switch (priority) {
    case 'high':
      return {
        bg: 'bg-red-100',
        border: 'border-red-500',
        text: 'text-red-700',
        button: 'bg-red-500',
        buttonActive: 'bg-red-600',
      };
    case 'medium':
      return {
        bg: 'bg-yellow-100',
        border: 'border-yellow-500',
        text: 'text-yellow-700',
        button: 'bg-yellow-500',
        buttonActive: 'bg-yellow-600',
      };
    case 'low':
      return {
        bg: 'bg-green-100',
        border: 'border-green-500',
        text: 'text-green-700',
        button: 'bg-green-500',
        buttonActive: 'bg-green-600',
      };
  }
};

export const getPriorityLabel = (priority: 'low' | 'medium' | 'high'): string => {
  switch (priority) {
    case 'high':
      return 'Alta';
    case 'medium':
      return 'Media';
    case 'low':
      return 'Baja';
  }
};

export const formatDate = (date: Date): string => {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${day}/${month}/${year}`;
};
