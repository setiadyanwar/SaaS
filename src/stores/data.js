import { writable } from 'svelte/store';

export const workspaces = writable([]);
export const projects = writable([]);
export const tasks = writable([]);
export const currentWorkspace = writable(null);
export const currentProject = writable(null);
