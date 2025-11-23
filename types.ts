export enum AppMode {
  LANDING = 'LANDING',
  CONSUMER = 'CONSUMER',
  FOUNDER = 'FOUNDER'
}

export enum RideStatus {
  IDLE = 'IDLE',
  SEARCHING = 'SEARCHING',
  EN_ROUTE = 'EN_ROUTE',
  ARRIVED = 'ARRIVED',
  IN_USE = 'IN_USE',
  COMPLETED = 'COMPLETED'
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface BusinessPlanSection {
  title: string;
  content: string;
}

export interface GeneratedVehicle {
  imageUrl: string;
  description: string;
}

export enum GeminiModel {
  TEXT = 'gemini-2.5-flash',
  IMAGE = 'gemini-2.5-flash-image',
  PRO_TEXT = 'gemini-3-pro-preview'
}
