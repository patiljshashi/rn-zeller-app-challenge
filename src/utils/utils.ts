// Utility function: Capitalize first letter only
export const formatLabel = (val: string) => {
    if (!val) return '';
    return val.charAt(0).toUpperCase() + val.slice(1).toLowerCase();
  };