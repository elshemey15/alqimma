// This file defines TypeScript types and interfaces used throughout the application. 

// Example of a type definition
export interface Investment {
  id: number;
  name: string;
  amount: number;
  date: Date;
}

// Example of an interface for a response from an API
export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}