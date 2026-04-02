<template>
  <header class="header">
    <div class="container">
      <div class="header-content">
        <NuxtLink to="/" class="logo">
          <img src="/images/coin-1.svg" alt="" class="logo-icon" />
          <span class="logo-text">Нумизматика Маркет</span>
        </NuxtLink>

        <nav class="nav">
          <NuxtLink to="/" class="nav-link">Главная</NuxtLink>
          <NuxtLink to="/catalog" class="nav-link">Каталог</NuxtLink>
          <NuxtLink to="/about" class="nav-link">О нас</NuxtLink>
        </nav>

        <div class="header-actions">
          <NuxtLink to="/sell" class="btn btn-primary btn-sell">
            Продать монету
          </NuxtLink>
          <button class="mobile-menu-btn" @click="toggleMenu">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      <!-- Мобильное меню -->
      <transition name="mobile-menu">
        <div class="mobile-nav" v-if="isMenuOpen">
          <NuxtLink to="/" class="mobile-nav-link" @click="closeMenu">Главная</NuxtLink>
          <NuxtLink to="/catalog" class="mobile-nav-link" @click="closeMenu">Каталог</NuxtLink>
          <NuxtLink to="/about" class="mobile-nav-link" @click="closeMenu">О нас</NuxtLink>
          <NuxtLink to="/sell" class="mobile-nav-link btn btn-primary" @click="closeMenu">Продать монету</NuxtLink>
        </div>
      </transition>
    </div>
  </header>
</template>

<script setup>
const isMenuOpen = ref(false);

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};

const closeMenu = () => {
  isMenuOpen.value = false;
};
</script>

<style scoped>
.header {
  background: var(--color-bg-secondary);
  border-bottom: 1px solid var(--color-border);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 0;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
  font-size: 1.25rem;
  color: var(--color-text-primary);
}

.logo-icon {
  width: 36px;
  height: 36px;
}

.logo-text {
  background: linear-gradient(135deg, var(--color-accent-primary), #5FA9A0);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.nav {
  display: flex;
  gap: 32px;
}

.nav-link {
  color: var(--color-text-secondary);
  font-weight: 500;
  padding: 8px 0;
  position: relative;
  transition: color 0.2s ease;
}

.nav-link:hover {
  color: var(--color-accent-primary);
}

.nav-link.router-link-active {
  color: var(--color-accent-primary);
}

.nav-link.router-link-active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--color-accent-primary);
  border-radius: 2px 2px 0 0;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.mobile-menu-btn {
  display: none;
  flex-direction: column;
  gap: 5px;
  padding: 8px;
  background: none;
  border: none;
  cursor: pointer;
}

.mobile-menu-btn span {
  width: 24px;
  height: 2px;
  background: var(--color-text-primary);
  border-radius: 2px;
  transition: all 0.3s ease;
}

.mobile-nav {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: var(--color-bg-secondary);
  border-bottom: 1px solid var(--color-border);
  padding: 16px 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-shadow: var(--shadow-md);
}

.mobile-nav-link {
  color: var(--color-text-primary);
  font-weight: 500;
  padding: 12px 0;
  border-bottom: 1px solid var(--color-border-light);
  transition: color 0.2s ease;
}

.mobile-nav-link:last-child {
  border-bottom: none;
}

.mobile-nav-link:hover {
  color: var(--color-accent-primary);
}

.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: all 0.3s ease;
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

@media (max-width: 768px) {
  .nav {
    display: none;
  }

  .btn-sell {
    display: none;
  }

  .mobile-menu-btn {
    display: flex;
  }

  .logo-text {
    font-size: 1.1rem;
  }

  .logo-icon {
    width: 32px;
    height: 32px;
  }
}

@media (max-width: 480px) {
  .header-content {
    padding: 12px 0;
  }

  .logo-text {
    font-size: 1rem;
  }
}
</style>
