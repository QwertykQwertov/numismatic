<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-section">
          <div class="footer-logo">
            <img src="/images/coin-1.svg" alt="" class="logo-icon" />
            <span class="logo-text">Нумизматика Маркет</span>
          </div>
          <p class="footer-description">
            Торговая площадка для коллекционеров монет и купюр.
            Надежные сделки и проверенные продавцы.
          </p>
        </div>
        
        <div class="footer-section">
          <h4 class="footer-title">Разделы</h4>
          <ul class="footer-links">
            <li><NuxtLink to="/catalog">Каталог</NuxtLink></li>
            <li><NuxtLink to="/sell">Продать</NuxtLink></li>
            <li><NuxtLink to="/about">О нас</NuxtLink></li>
          </ul>
        </div>
        
        <div class="footer-section">
          <h4 class="footer-title">Категории</h4>
          <ul class="footer-links">
            <li><NuxtLink to="/catalog?type=coins">Монеты</NuxtLink></li>
            <li><NuxtLink to="/catalog?type=banknotes">Купюры</NuxtLink></li>
            <li><NuxtLink to="/catalog?rare=true">Редкие</NuxtLink></li>
          </ul>
        </div>
        
        <div class="footer-section">
          <h4 class="footer-title">Контакты</h4>
          <ul class="footer-links">
            <li>
              <a href="mailto:info@numismatics.market">info@numismatics.market</a>
            </li>
            <li>
              <a href="tel:+79991234567">+7 (999) 123-45-67</a>
            </li>
          </ul>
        </div>
      </div>
      
      <div class="footer-bottom">
        <p>&copy; 2024 Нумизматика Маркет. Все права защищены.</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
</script>

<style scoped>
.footer {
  background: var(--color-bg-secondary);
  border-top: 1px solid var(--color-border);
  padding: 48px 0 24px;
  margin-top: 64px;
}

.footer-content {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 48px;
  margin-bottom: 40px;
}

.footer-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
  font-size: 1.25rem;
  margin-bottom: 16px;
}

.logo-icon {
  width: 32px;
  height: 32px;
}

.logo-text {
  background: linear-gradient(135deg, var(--color-accent-primary), #5FA9A0);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.footer-description {
  color: var(--color-text-secondary);
  font-size: 0.95rem;
  line-height: 1.7;
}

.footer-title {
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 16px;
  color: var(--color-text-primary);
}

.footer-links {
  list-style: none;
}

.footer-links li {
  margin-bottom: 10px;
}

.footer-links a {
  color: var(--color-text-secondary);
  font-size: 0.95rem;
  transition: color 0.2s ease;
}

.footer-links a:hover {
  color: var(--color-accent-primary);
}

.footer-bottom {
  padding-top: 24px;
  border-top: 1px solid var(--color-border-light);
  text-align: center;
}

.footer-bottom p {
  color: var(--color-text-muted);
  font-size: 0.875rem;
}

@media (max-width: 768px) {
  .footer-content {
    grid-template-columns: 1fr;
    gap: 32px;
    text-align: center;
  }

  .footer-logo {
    justify-content: center;
  }

  .footer {
    padding: 32px 0 16px;
  }

  .footer-links {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
}

@media (max-width: 480px) {
  .footer-description {
    font-size: 0.9rem;
  }

  .footer-title {
    font-size: 0.95rem;
  }

  .footer-links li {
    margin-bottom: 8px;
  }
}
</style>
