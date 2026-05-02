import { writable } from 'svelte/store';

function createAuthStore() {
  const { subscribe, set, update } = writable({
    isAuthenticated: false,
    user: null,
    loading: true
  });

  return {
    subscribe,
    setUser: (user) => update(state => ({ ...state, isAuthenticated: true, user, loading: false })),
    logout: () => set({ isAuthenticated: false, user: null, loading: false }),
    setLoading: (loading) => update(state => ({ ...state, loading }))
  };
}

export const auth = createAuthStore();
