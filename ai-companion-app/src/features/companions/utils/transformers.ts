export const toCamelCase = (str: string): string => {
  return str.replace(/_([a-z])/g, (g) => g[1].toUpperCase());
};

export const toSnakeCase = (str: string): string => {
  return str.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
};

export const transformKeysToSnakeCase = (obj: Record<string, any>): Record<string, any> => {
  const result: Record<string, any> = {};
  
  Object.keys(obj).forEach((key) => {
    const value = obj[key];
    const snakeKey = toSnakeCase(key);
    
    if (Array.isArray(value)) {
      result[snakeKey] = value.map((item) => 
        typeof item === 'object' && item !== null
          ? transformKeysToSnakeCase(item)
          : item
      );
    } else if (typeof value === 'object' && value !== null) {
      result[snakeKey] = transformKeysToSnakeCase(value);
    } else {
      result[snakeKey] = value;
    }
  });
  
  return result;
};

export const transformKeysToCamelCase = (obj: Record<string, any>): Record<string, any> => {
  const result: Record<string, any> = {};
  
  Object.keys(obj).forEach((key) => {
    const value = obj[key];
    const camelKey = toCamelCase(key);
    
    if (Array.isArray(value)) {
      result[camelKey] = value.map((item) =>
        typeof item === 'object' && item !== null
          ? transformKeysToCamelCase(item)
          : item
      );
    } else if (typeof value === 'object' && value !== null) {
      result[camelKey] = transformKeysToCamelCase(value);
    } else {
      result[camelKey] = value;
    }
  });
  
  return result;
};
