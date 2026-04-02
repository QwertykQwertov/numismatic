<template>
  <div class="about-page">
    <div class="container">
      <!-- Hero -->
      <section class="about-hero">
        <h1 class="page-title">О проекте</h1>
        <p class="page-subtitle">Частная коллекция монет и купюр со всего мира</p>
      </section>

      <!-- О нас -->
      <section class="about-section">
        <div class="about-content">
          <h2>Приветствую!</h2>
          <p>
            Меня зовут Михаил, и я занимаюсь нумизматикой уже более 15 лет. Этот сайт — моя личная коллекция, где я
            выставляю на продажу редкие и интересные экземпляры из своего собрания.
          </p>
          <p>
            Здесь вы найдёте монеты и банкноты не только России и СССР, но и других стран Европы и Азии. Каждая вещь в
            коллекции прошла через мои руки и была тщательно отобрана. Я лично гарантирую подлинность всех
            представленных предметов.
          </p>
          <p>
            Если у вас есть интересные монеты или купюры, которые вы хотели бы продать, — свяжитесь со мной. Я всегда
            открыт к предложениям о покупке редких экземпляров или обмене.
          </p>
        </div>
      </section>

      <!-- Преимущества -->
      <section class="features-section">
        <h2 class="section-title text-center">Почему выбирают меня</h2>

        <div class="features-grid">
          <div class="feature-card">
            <span class="feature-icon">✓</span>
            <h3>Подлинные экземпляры</h3>
            <p>Все монеты и купюры проверены лично мной. Я дорожу репутацией и гарантирую подлинность каждого лота.</p>
          </div>

          <div class="feature-card">
            <span class="feature-icon">📸</span>
            <h3>Честные фото</h3>
            <p>Делаю детальные фотографии каждого предмета, чтобы вы могли оценить состояние перед покупкой.</p>
          </div>

          <div class="feature-card">
            <span class="feature-icon">💬</span>
            <h3>Личный контакт</h3>
            <p>Всегда на связи и готов ответить на вопросы. Помогу с выбором и дам консультацию по сохранности.</p>
          </div>

          <div class="feature-card">
            <span class="feature-icon">📦</span>
            <h3>Надёжная упаковка</h3>
            <p>Бережно упакую и отправлю заказным письмом со страхованием. Отправляю по всей России и странам СНГ.</p>
          </div>

          <div class="feature-card">
            <span class="feature-icon">🌍</span>
            <h3>Разнообразие</h3>
            <p>
              В коллекции представлены монеты и банкноты разных эпох и стран: от Российской империи до современных
              выпусков.
            </p>
          </div>

          <div class="feature-card">
            <span class="feature-icon">🤝</span>
            <h3>Выкуп коллекций</h3>
            <p>Рассмотрю предложения о продаже ваших монет и купюр. Оценка бесплатно, расчёт сразу.</p>
          </div>
        </div>
      </section>

      <!-- Контакты -->
      <section class="contact-section">
        <h2 class="section-title text-center">Свяжитесь со мной</h2>
        <p class="section-subtitle text-center">По вопросам покупки, продажи или обмена</p>

        <div class="contact-grid">
          <div class="contact-card">
            <span class="contact-icon">📧</span>
            <h4>Email</h4>
            <a href="mailto:collector@example.com">collector@example.com</a>
          </div>

          <div class="contact-card">
            <span class="contact-icon">📞</span>
            <h4>Телефон</h4>
            <a href="tel:+79991234567">+7 (999) 123-45-67</a>
          </div>

          <div class="contact-card">
            <span class="contact-icon">💬</span>
            <h4>Мессенджеры</h4>
            <p>Telegram, WhatsApp</p>
          </div>

          <div class="contact-card">
            <span class="contact-icon">🕐</span>
            <h4>Режим работы</h4>
            <p>Пн-Вс с 9:00 до 21:00</p>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
useHead({
  title: "О нас | Нумизматика Маркет",
});
</script>

<style scoped>
.about-page {
  padding: 40px 0;
}

.about-hero {
  text-align: center;
  padding: 60px 0;
  background: linear-gradient(135deg, var(--color-bg-accent) 0%, var(--color-accent-secondary) 100%);
  border-radius: var(--radius-lg);
  margin-bottom: 60px;
}

.page-title {
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 16px;
}

.page-subtitle {
  font-size: 1.25rem;
  color: var(--color-text-secondary);
  max-width: 600px;
  margin: 0 auto;
}

.about-section {
  margin-bottom: 80px;
}

.about-content {
  max-width: 800px;
  margin: 0 auto 48px;
}

.about-content h2 {
  font-size: 1.75rem;
  margin-bottom: 20px;
}

.about-content p {
  font-size: 1.05rem;
  color: var(--color-text-secondary);
  line-height: 1.8;
  margin-bottom: 16px;
}

.about-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.stat-card {
  background: var(--color-bg-secondary);
  padding: 32px 24px;
  border-radius: var(--radius-md);
  text-align: center;
  box-shadow: var(--shadow-sm);
}

.stat-value {
  display: block;
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--color-accent-primary);
  margin-bottom: 8px;
}

.stat-label {
  color: var(--color-text-secondary);
  font-size: 0.95rem;
}

.features-section {
  margin-bottom: 80px;
}

.section-title {
  font-size: 2rem;
  margin-bottom: 48px;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
}

.feature-card {
  background: var(--color-bg-secondary);
  padding: 32px;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
  text-align: center;
}

.feature-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
}

.feature-icon {
  font-size: 3rem;
  display: block;
  margin-bottom: 20px;
}

.feature-card h3 {
  font-size: 1.25rem;
  margin-bottom: 12px;
}

.feature-card p {
  color: var(--color-text-secondary);
  line-height: 1.7;
}

.contact-section {
  margin-bottom: 40px;
}

.contact-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.contact-card {
  background: var(--color-bg-secondary);
  padding: 32px 24px;
  border-radius: var(--radius-md);
  text-align: center;
  box-shadow: var(--shadow-sm);
}

.contact-icon {
  font-size: 2.5rem;
  display: block;
  margin-bottom: 16px;
}

.contact-card h4 {
  font-size: 1rem;
  margin-bottom: 8px;
}

.contact-card a {
  color: var(--color-accent-primary);
  font-weight: 500;
}

.contact-card p {
  color: var(--color-text-secondary);
}

@media (max-width: 1024px) {
  .about-stats,
  .features-grid,
  .contact-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .page-title {
    font-size: 2.25rem;
  }
}

@media (max-width: 768px) {
  .about-hero {
    padding: 40px 16px;
  }

  .page-title {
    font-size: 1.75rem;
  }

  .page-subtitle {
    font-size: 1rem;
    padding: 0 12px;
  }

  .about-stats,
  .features-grid,
  .contact-grid {
    grid-template-columns: 1fr;
  }

  .stat-card,
  .feature-card,
  .contact-card {
    padding: 24px 16px;
  }
}

@media (max-width: 480px) {
  .about-hero {
    padding: 30px 12px;
    border-radius: var(--radius-md);
  }

  .page-title {
    font-size: 1.5rem;
  }

  .page-subtitle {
    font-size: 0.9rem;
  }

  .about-content {
    padding: 0 8px;
  }

  .about-content h2 {
    font-size: 1.25rem;
  }

  .about-content p {
    font-size: 0.95rem;
  }

  .stat-value {
    font-size: 2rem;
  }
}
</style>
