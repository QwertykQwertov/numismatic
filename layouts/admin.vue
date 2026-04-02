<template>
  <div class="admin-layout">
    <aside class="admin-sidebar">
      <div class="sidebar-header">
        <img src="/images/coin-1.svg" alt="" class="sidebar-icon" />
        <span>Нумизматика</span>
      </div>

      <nav class="sidebar-nav">
        <NuxtLink to="/admin/products" class="sidebar-link" :class="{ active: isActive('/admin/products') }">
          📦 Лоты
        </NuxtLink>
        <NuxtLink to="/admin/offers" class="sidebar-link" :class="{ active: isActive('/admin/offers') }">
          📬 Предложенные товары
        </NuxtLink>
        <NuxtLink to="/" class="sidebar-link" target="_blank">
          🔗 На сайт
        </NuxtLink>
      </nav>

      <div class="sidebar-footer">
        <button @click="logout" class="btn-logout">
          🚪 Выйти
        </button>
      </div>
    </aside>

    <main class="admin-content">
      <slot />
    </main>
  </div>
</template>

<script setup>
const router = useRouter();
const route = useRoute();

const logout = () => {
  localStorage.removeItem('admin_token');
  localStorage.removeItem('admin_user');
  window.location.href = '/admin/login';
};

const isActive = (path) => {
  return route.path === path;
};

definePageMeta({
  middleware: ['auth']
});
</script>

<style scoped>
.admin-layout {
  display: flex;
  min-height: 100vh;
}

.admin-sidebar {
  width: 260px;
  background: var(--color-bg-secondary);
  border-right: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  position: fixed;
  height: 100vh;
  overflow-y: auto;
}

.sidebar-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px;
  border-bottom: 1px solid var(--color-border);
  font-weight: 600;
  font-size: 1.1rem;
}

.sidebar-icon {
  width: 32px;
  height: 32px;
}

.sidebar-nav {
  flex: 1;
  padding: 16px 0;
}

.sidebar-link {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 20px;
  color: var(--color-text-secondary);
  transition: all 0.2s ease;
}

.sidebar-link:hover {
  background: var(--color-bg-accent);
  color: var(--color-accent-primary);
}

.sidebar-link.active {
  background: var(--color-bg-accent);
  color: var(--color-accent-primary);
  border-right: 3px solid var(--color-accent-primary);
}

.sidebar-footer {
  padding: 16px 20px;
  border-top: 1px solid var(--color-border);
}

.btn-logout {
  width: 100%;
  padding: 10px;
  background: #FDE8E8;
  color: #C94A4A;
  border: none;
  border-radius: var(--radius-sm);
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s ease;
}

.btn-logout:hover {
  background: #FCCFCF;
}

.admin-content {
  flex: 1;
  margin-left: 260px;
  padding: 32px;
  background: var(--color-bg-primary);
  min-height: 100vh;
}

@media (max-width: 768px) {
  .admin-sidebar {
    width: 100%;
    height: auto;
    position: relative;
  }

  .admin-content {
    margin-left: 0;
  }
}
</style>
