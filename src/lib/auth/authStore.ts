// src/auth/authStore.ts
import { writable } from 'svelte/store';
import type { User } from '../../types/user';

const userStore = writable<User | null>(null);

export const auth = {
    subscribe: userStore.subscribe,

    login: async (email: string, password: string) => {
        // mock API
        userStore.set({
            id: 1,
            email,
            role: email === "admin@gmail.com" ? "admin" : "user",
            token: "jwt-token"
        });
    },

    logout: () => userStore.set(null),
};