import { ref, computed } from 'vue';
import axios from 'axios';
import { useRouter } from 'vue-router';

const user = ref(null);
const router = useRouter();

export function useAuth() {

    const isAuthenticated = computed(() => !!user.value);

    const fetchUser = async () => {
        try {
            const { data } = await axios.get('/api/user');
            user.value = data;
        } catch {
            user.value = null;
        }
    };

    const logout = async () => {
        await axios.post('/api/logout');
        user.value = null;
        await router.push({ name: 'sign' });
    };

    return { user, isAuthenticated, fetchUser, logout };
}
