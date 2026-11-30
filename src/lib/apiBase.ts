// Shared base-URL helpers for the various backend services.
// Centralised here so the trailing-slash stripping and settings lookup
// live in one place instead of being copy-pasted into every service module.
import { useSettingsStore } from '@/stores/settingsStore';

export function proxyBase(): string {
  return useSettingsStore.getState().proxyBaseUrl.replace(/\/$/, '');
}

export function anivexaBase(): string {
  return useSettingsStore.getState().anivexaBaseUrl.replace(/\/$/, '');
}

export function consumetBase(): string {
  return useSettingsStore.getState().consumetBaseUrl.replace(/\/$/, '');
}