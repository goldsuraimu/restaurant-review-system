import { useRouter, useRoute } from 'vue-router';
import { storeToRefs } from 'pinia';

import { useAuthStore } from '@/stores/auth';

export function useGuestAuthRedirect() {
  const authStore = useAuthStore();
  const { isAuthenticated } = storeToRefs(authStore);

  const router = useRouter();
  const route = useRoute();

  async function checkAuth() {
    await authStore.fetchCurrentUser();

    if (!isAuthenticated.value) return;

    const redirectTo =
      typeof route.query.redirect === 'string' &&
        route.query.redirect.startsWith('/')
        ? route.query.redirect
        : '/';

    await router.replace(redirectTo);
  }

  return {
    checkAuth,
  };
}