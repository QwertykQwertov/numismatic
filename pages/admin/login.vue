<template>
  <div class="login-page">
    <div class="login-container">
      <div class="login-card">
        <div class="login-header">
          <img src="/images/coin-1.svg" alt="" class="login-icon" />
          <h1>Админ-панель</h1>
          <p>Нумизматика Маркет</p>
        </div>

        <form @submit.prevent="handleLogin" class="login-form">
          <div class="form-group">
            <label class="form-label">Логин</label>
            <input
              type="text"
              v-model="username"
              class="form-input"
              placeholder="admin"
              required
            />
          </div>

          <div class="form-group">
            <label class="form-label">Пароль</label>
            <input
              type="password"
              v-model="password"
              class="form-input"
              placeholder="••••••••"
              required
            />
          </div>

          <div class="error-message" v-if="error">
            {{ error }}
          </div>

          <button type="submit" class="btn btn-primary btn-login" :disabled="loading">
            {{ loading ? 'Вход...' : 'Войти' }}
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
const router = useRouter();
const username = ref('');
const password = ref('');
const error = ref('');
const loading = ref(false);

// Проверка авторизации при загрузке
onMounted(() => {
  const token = localStorage.getItem('admin_token');
  if (token) {
    router.push('/admin/products');
  }
});

const handleLogin = async () => {
  error.value = '';
  loading.value = true;

  try {
    const response = await $fetch('/api/auth/login', {
      method: 'POST',
      body: {
        username: username.value,
        password: password.value
      }
    });

    localStorage.setItem('admin_token', response.token);
    localStorage.setItem('admin_user', JSON.stringify(response.user));
    
    router.push('/admin/products');
  } catch (e) {
    error.value = e.data?.message || 'Ошибка входа';
  } finally {
    loading.value = false;
  }
};

definePageMeta({
  layout: false
});
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--color-bg-accent) 0%, var(--color-accent-secondary) 100%);
}

.login-container {
  width: 100%;
  max-width: 420px;
  padding: 24px;
}

.login-card {
  background: var(--color-bg-secondary);
  border-radius: var(--radius-md);
  padding: 40px;
  box-shadow: var(--shadow-md);
}

.login-header {
  text-align: center;
  margin-bottom: 32px;
}

.login-icon {
  width: 64px;
  height: 64px;
  margin-bottom: 16px;
}

.login-header h1 {
  font-size: 1.75rem;
  margin-bottom: 8px;
  color: var(--color-text-primary);
}

.login-header p {
  color: var(--color-text-secondary);
  font-size: 0.95rem;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-label {
  font-weight: 500;
  color: var(--color-text-primary);
}

.form-input {
  padding: 12px 16px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-family: inherit;
  font-size: 1rem;
  transition: border-color 0.2s ease;
}

.form-input:focus {
  outline: none;
  border-color: var(--color-accent-primary);
}

.error-message {
  color: var(--color-error);
  font-size: 0.9rem;
  text-align: center;
  padding: 8px;
  background: #FDE8E8;
  border-radius: var(--radius-sm);
}

.btn-login {
  padding: 14px;
  font-size: 1rem;
  font-weight: 600;
}

.btn-login:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

@media (max-width: 480px) {
  .login-card {
    padding: 32px 24px;
  }
}
</style>
