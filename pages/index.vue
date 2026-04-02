<template>
  <div class="home">
    <!-- Hero секция -->
    <section class="hero">
      <div class="container">
        <div class="hero-content">
          <h1 class="hero-title">
            Коллекционные монеты <br />и купюры России и мира
          </h1>
          <p class="hero-subtitle">
            Каталог редких монет и купюр из личной коллекции.
            Также вы можете предложить свой лот на рассмотрение
          </p>
          <div class="hero-actions">
            <NuxtLink to="/catalog" class="btn btn-primary">
              Смотреть каталог
            </NuxtLink>
            <NuxtLink to="/sell" class="btn btn-secondary">
              Продать монету
            </NuxtLink>
          </div>
        </div>
        <div class="hero-image">
          <div class="coin-visual">
            <img src="/images/coin-1.svg" alt="Монета" class="coin coin-large" />
            <img src="/images/coin-2.svg" alt="Монета" class="coin coin-medium coin-1" />
            <img src="/images/coin-3.svg" alt="Монета" class="coin coin-small coin-2" />
            <img src="/images/banknote-1.svg" alt="Купюра" class="coin coin-small coin-3" />
          </div>
        </div>
      </div>
    </section>

    <!-- Категории -->
    <section class="categories">
      <div class="container">
        <h2 class="section-title text-center">Категории</h2>
        <p class="section-subtitle text-center">Выберите интересующую категорию</p>
        
        <div class="categories-grid">
          <NuxtLink to="/catalog?type=coin" class="category-card">
            <img src="/images/coin-1.svg" alt="Монеты" class="category-icon" />
            <h3>Монеты</h3>
            <p>Российские и зарубежные</p>
          </NuxtLink>

          <NuxtLink to="/catalog?type=banknote" class="category-card">
            <img src="/images/banknote-1.svg" alt="Купюры" class="category-icon" />
            <h3>Купюры</h3>
            <p>Банкноты разных эпох</p>
          </NuxtLink>

          <NuxtLink to="/catalog?rare=true" class="category-card">
            <span class="category-icon">⭐</span>
            <h3>Редкие</h3>
            <p>Уникальные экземпляры</p>
          </NuxtLink>

          <NuxtLink to="/catalog?period=imperial" class="category-card">
            <span class="category-icon">👑</span>
            <h3>Имперские</h3>
            <p>Монеты Российской империи</p>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Популярные товары -->
    <section class="featured">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Популярные лоты</h2>
          <NuxtLink to="/catalog" class="view-all">
            Смотреть все →
          </NuxtLink>
        </div>
        
        <div class="products-grid">
          <ProductCard 
            v-for="product in featuredProducts" 
            :key="product.id" 
            :product="product" 
          />
        </div>
      </div>
    </section>

    <!-- Преимущества -->
    <section class="benefits">
      <div class="container">
        <h2 class="section-title text-center">Почему выбирают меня</h2>
        <p class="section-subtitle text-center">Частный коллекционер с многолетним опытом</p>

        <div class="benefits-grid">
          <div class="benefit-card">
            <span class="benefit-icon">✓</span>
            <h3>Подлинные экземпляры</h3>
            <p>Все монеты и купюры проверены лично, гарантирую подлинность</p>
          </div>

          <div class="benefit-card">
            <span class="benefit-icon">📸</span>
            <h3>Честные фото</h3>
            <p>Детальные фотографии каждого предмета для оценки состояния</p>
          </div>

          <div class="benefit-card">
            <span class="benefit-icon">💬</span>
            <h3>Личный контакт</h3>
            <p>Всегда на связи, готов ответить на вопросы и дать консультацию</p>
          </div>

          <div class="benefit-card">
            <span class="benefit-icon">📦</span>
            <h3>Надёжная отправка</h3>
            <p>Бережная упаковка и отправка со страхованием по всей России</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const featuredProducts = ref([]);

const loadFeaturedProducts = async () => {
  try {
    const allProducts = await $fetch('/api/products');
    featuredProducts.value = Array.isArray(allProducts) ? allProducts.slice(0, 4) : [];
  } catch (e) {
    console.error('Ошибка загрузки товаров:', e);
    featuredProducts.value = [];
  }
};

onMounted(() => {
  loadFeaturedProducts();
});
</script>

<style scoped>
.hero {
  background: linear-gradient(135deg, var(--color-bg-accent) 0%, var(--color-accent-secondary) 100%);
  padding: 80px 0;
  overflow: hidden;
}

.hero .container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 64px;
  align-items: center;
}

.hero-content {
  max-width: 560px;
}

.hero-title {
  font-size: 3rem;
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 20px;
  color: var(--color-text-primary);
}

.hero-subtitle {
  font-size: 1.125rem;
  color: var(--color-text-secondary);
  margin-bottom: 32px;
  line-height: 1.7;
}

.hero-actions {
  display: flex;
  gap: 16px;
}

.hero-image {
  display: flex;
  justify-content: center;
  align-items: center;
}

.coin-visual {
  position: relative;
  width: 400px;
  height: 400px;
}

.coin {
  position: absolute;
  display: block;
  filter: drop-shadow(0 8px 24px rgba(0, 0, 0, 0.15));
  animation: float 6s ease-in-out infinite;
}

.coin img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.coin-large {
  width: 200px;
  height: 200px;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.coin-1 {
  width: 100px;
  height: 100px;
  top: 10%;
  right: 10%;
  animation-delay: -2s;
}

.coin-2 {
  width: 70px;
  height: 70px;
  bottom: 20%;
  left: 5%;
  animation-delay: -4s;
}

.coin-3 {
  width: 70px;
  height: 70px;
  top: 30%;
  left: 10%;
  animation-delay: -1s;
}

@keyframes float {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(5deg); }
}

.categories {
  padding: 80px 0;
}

.categories-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.category-card {
  background: var(--color-bg-secondary);
  border-radius: var(--radius-md);
  padding: 32px 24px;
  text-align: center;
  box-shadow: var(--shadow-sm);
  transition: all 0.3s ease;
  border: 1px solid var(--color-border);
}

.category-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
  border-color: var(--color-accent-primary);
}

.category-icon {
  width: 64px;
  height: 64px;
  display: block;
  margin: 0 auto 16px;
}

.category-card h3 {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 8px;
  color: var(--color-text-primary);
}

.category-card p {
  font-size: 0.9rem;
  color: var(--color-text-secondary);
}

.featured {
  padding: 80px 0;
  background: var(--color-bg-secondary);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
}

.view-all {
  color: var(--color-accent-primary);
  font-weight: 500;
  transition: color 0.2s ease;
}

.view-all:hover {
  color: #5FA9A0;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.benefits {
  padding: 80px 0;
  background: linear-gradient(135deg, var(--color-accent-gold) 0%, var(--color-accent-warm) 100%);
}

.benefits-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 32px;
  margin-top: 48px;
}

.benefit-card {
  text-align: center;
  padding: 32px 24px;
  background: rgba(255, 255, 255, 0.6);
  border-radius: var(--radius-md);
  backdrop-filter: blur(10px);
}

.benefit-icon {
  font-size: 2.5rem;
  display: block;
  margin-bottom: 16px;
}

.benefit-card h3 {
  font-size: 1.125rem;
  font-weight: 600;
  margin-bottom: 8px;
  color: var(--color-text-primary);
}

.benefit-card p {
  font-size: 0.9rem;
  color: var(--color-text-secondary);
  line-height: 1.6;
}

@media (max-width: 1024px) {
  .categories-grid,
  .products-grid,
  .benefits-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .hero .container {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .hero-content {
    max-width: 100%;
  }

  .hero-actions {
    justify-content: center;
  }

  .coin-visual {
    width: 300px;
    height: 300px;
  }

  .coin-large {
    width: 150px;
    height: 150px;
  }

  .coin-1 {
    width: 80px;
    height: 80px;
  }

  .coin-2,
  .coin-3 {
    width: 50px;
    height: 50px;
  }
}

@media (max-width: 768px) {
  .hero {
    padding: 60px 0;
  }

  .hero-title {
    font-size: 2rem;
  }

  .hero-subtitle {
    font-size: 1rem;
  }

  .hero-actions {
    flex-direction: column;
    gap: 12px;
  }

  .btn {
    width: 100%;
    justify-content: center;
  }

  .coin-visual {
    width: 250px;
    height: 250px;
    margin: 0 auto;
  }

  .categories,
  .featured,
  .benefits {
    padding: 60px 0;
  }

  .section-title {
    font-size: 1.5rem;
  }

  .section-subtitle {
    font-size: 0.95rem;
  }
}

@media (max-width: 480px) {
  .hero {
    padding: 40px 0;
  }

  .hero-title {
    font-size: 1.5rem;
  }

  .coin-visual {
    width: 200px;
    height: 200px;
  }

  .coin-large {
    width: 100px;
    height: 100px;
  }

  .coin-1 {
    width: 60px;
    height: 60px;
  }

  .coin-2,
  .coin-3 {
    width: 40px;
    height: 40px;
  }

  .categories-grid,
  .products-grid,
  .benefits-grid {
    grid-template-columns: 1fr;
  }

  .category-card {
    padding: 24px 16px;
  }

  .category-icon {
    width: 48px;
    height: 48px;
  }
}
</style>
