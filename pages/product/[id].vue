<template>
  <div class="product-page">
    <div class="container">
      <NuxtLink to="/catalog" class="back-link">
        ← Назад в каталог
      </NuxtLink>

      <div class="product-content" v-if="product">
        <!-- Галерея -->
        <div class="product-gallery">
          <div class="main-image" @click="openImageModal">
            <img :src="currentImage" :alt="product.name" />
            <div class="image-zoom-hint">
              <span>🔍</span>
            </div>
          </div>
          <div class="image-thumbnails" v-if="product.images?.length > 1">
            <div
              v-for="(image, index) in product.images"
              :key="image.id"
              class="thumbnail"
              :class="{ active: currentImageIndex === index }"
              @click="currentImageIndex = index"
            >
              <img :src="getImageUrl(image.id)" :alt="`${product.name} - фото ${index + 1}`" />
            </div>
          </div>
        </div>

        <!-- Информация -->
        <div class="product-details">
          <div class="product-badges">
            <span class="badge" :class="product.type">
              {{ product.type === 'coin' ? 'Монета' : 'Купюра' }}
            </span>
            <span class="badge rare" v-if="product.isRare">★ Редкая</span>
          </div>

          <h1 class="product-name">{{ product.name }}</h1>
          <p class="product-year">{{ product.year }} год</p>

          <div class="product-price-block">
            <span class="price-label">Цена</span>
            <span class="price-value">{{ formatPrice(product.price) }} ₽</span>
          </div>

          <div class="product-specs">
            <div class="spec-item">
              <span class="spec-label">Состояние</span>
              <span class="spec-value" :class="product.condition">
                {{ conditionLabels[product.condition] }}
              </span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Период</span>
              <span class="spec-value">{{ periodLabels[product.period] || product.period }}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Продавец</span>
              <span class="spec-value seller">
                <span class="seller-avatar">{{ getInitials(product.seller) }}</span>
                {{ product.seller }}
              </span>
            </div>
          </div>

          <div class="product-actions">
            <button class="btn btn-primary btn-large" @click="showContact = true">
              Связаться с продавцом
            </button>
            <button class="btn btn-secondary btn-large">
              ♥ В избранное
            </button>
          </div>

          <div class="product-description">
            <h3>Описание</h3>
            <p>
              {{ product.description || 'Коллекционный экземпляр в отличном состоянии. Оригинальный предмет своего времени. Подходит для серьёзной коллекции. Возможна отправка по всей России с надёжной упаковкой и страхованием.' }}
            </p>
          </div>
        </div>
      </div>

      <div class="not-found" v-else>
        <span class="not-found-icon">🔍</span>
        <h2>Товар не найден</h2>
        <p>К сожалению, товар с таким идентификатором не существует</p>
        <NuxtLink to="/catalog" class="btn btn-primary">
          Вернуться в каталог
        </NuxtLink>
      </div>

      <!-- Модальное окно контактов -->
      <div class="modal-overlay" v-if="showContact" @click="showContact = false">
        <div class="modal" @click.stop>
          <button class="modal-close" @click="showContact = false">×</button>
          <h3>Контакты продавца</h3>
          <div class="contact-info">
            <p><strong>{{ product?.seller }}</strong></p>
            <p>Телефон: {{ product?.phone || '+7 (___) ___-__-__' }}</p>
            <p>Email: {{ product?.email || 'не указан' }}</p>
            <p class="contact-note">
              Пожалуйста, упоминайте номер лота при обращении
            </p>
          </div>
        </div>
      </div>

      <!-- Модальное окно для просмотра изображения -->
      <div class="image-modal-overlay" v-if="showImageModal" @click="closeImageModal">
        <div class="image-modal" @click.stop>
          <button class="modal-close image-modal-close" @click="closeImageModal">×</button>
          
          <!-- Кнопка влево -->
          <button class="modal-nav modal-nav-prev" @click="prevImage" v-if="product?.images?.length > 1">
            ‹
          </button>
          
          <img :src="currentImage" :alt="product.name" class="image-modal-img" />
          
          <!-- Кнопка вправо -->
          <button class="modal-nav modal-nav-next" @click="nextImage" v-if="product?.images?.length > 1">
            ›
          </button>
          
          <p class="image-modal-caption">
            {{ product.name }}
            <span class="image-counter" v-if="product?.images?.length > 1">
              ({{ currentImageIndex + 1 }} / {{ product.images.length }})
            </span>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const route = useRoute();

const product = ref(null);
const currentImageIndex = ref(0);
const showImageModal = ref(false);

const openImageModal = () => {
  showImageModal.value = true;
};

const closeImageModal = () => {
  showImageModal.value = false;
};

const prevImage = () => {
  if (product.value?.images && currentImageIndex.value > 0) {
    currentImageIndex.value--;
  }
};

const nextImage = () => {
  if (product.value?.images && currentImageIndex.value < product.value.images.length - 1) {
    currentImageIndex.value++;
  }
};

const handleKeyboard = (e) => {
  if (!showImageModal.value) return;
  if (e.key === "ArrowLeft") {
    prevImage();
  } else if (e.key === "ArrowRight") {
    nextImage();
  } else if (e.key === "Escape") {
    closeImageModal();
  }
};

const conditionLabels = {
  excellent: 'Отличное',
  good: 'Хорошее',
  fair: 'Удовлетворительное',
  poor: 'Плохое'
};

const periodLabels = {
  imperial: 'Российская империя',
  soviet: 'СССР',
  modern: 'Современная Россия',
  foreign: 'Иностранный'
};

const productId = computed(() => parseInt(route.params.id));

const currentImage = computed(() => {
  if (!product.value?.images?.length) return '';
  return getImageUrl(product.value.images[currentImageIndex.value]?.id);
});

const loadProduct = async () => {
  try {
    product.value = await $fetch(`/api/products/${route.params.id}`);
    currentImageIndex.value = 0;
  } catch (e) {
    product.value = null;
  }
};

const showContact = ref(false);

const formatPrice = (price) => {
  return new Intl.NumberFormat('ru-RU').format(price || 0);
};

const getInitials = (name) => {
  if (!name) return '??';
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
};

const getImageUrl = (imageId) => {
  if (!imageId) return '';
  return `/api/uploads/${imageId}`;
};

useHead({
  title: () => product.value ? `${product.value.name} | Нумизматика Маркет` : 'Товар'
});

onMounted(() => {
  loadProduct();
  window.addEventListener("keydown", handleKeyboard);
});

onUnmounted(() => {
  window.removeEventListener("keydown", handleKeyboard);
});
</script>

<style scoped>
.product-page {
  padding: 40px 0;
}

.back-link {
  display: inline-flex;
  align-items: center;
  color: var(--color-text-secondary);
  font-weight: 500;
  margin-bottom: 24px;
  transition: color 0.2s ease;
}

.back-link:hover {
  color: var(--color-accent-primary);
}

.product-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
}

.product-gallery {
  position: sticky;
  top: 100px;
  height: fit-content;
}

.main-image {
  background: var(--color-bg-secondary);
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: var(--shadow-md);
  margin-bottom: 16px;
  cursor: pointer;
  position: relative;
}

.main-image img {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.main-image:hover img {
  transform: scale(1.05);
}

.image-zoom-hint {
  position: absolute;
  bottom: 12px;
  right: 12px;
  width: 32px;
  height: 32px;
  background: rgba(0, 0, 0, 0.6);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.main-image:hover .image-zoom-hint {
  opacity: 1;
}

.image-thumbnails {
  display: flex;
  gap: 12px;
}

.thumbnail {
  width: 80px;
  height: 80px;
  border-radius: var(--radius-sm);
  overflow: hidden;
  border: 2px solid transparent;
  cursor: pointer;
  transition: border-color 0.2s ease;
}

.thumbnail.active {
  border-color: var(--color-accent-primary);
}

.thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.product-details {
  padding: 24px 0;
}

.product-badges {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}

.badge {
  padding: 6px 12px;
  border-radius: var(--radius-sm);
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
}

.badge.coin {
  background: var(--color-accent-gold);
  color: #8B6914;
}

.badge.banknote {
  background: var(--color-accent-primary);
  color: white;
}

.badge.rare {
  background: var(--color-accent-warm);
  color: #8B4513;
}

.product-name {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 8px;
  line-height: 1.3;
}

.product-year {
  font-size: 1.125rem;
  color: var(--color-text-secondary);
  margin-bottom: 24px;
}

.product-price-block {
  background: var(--color-bg-accent);
  padding: 24px;
  border-radius: var(--radius-md);
  margin-bottom: 24px;
}

.price-label {
  display: block;
  font-size: 0.875rem;
  color: var(--color-text-secondary);
  margin-bottom: 4px;
}

.price-value {
  font-size: 2rem;
  font-weight: 700;
  color: var(--color-text-primary);
}

.product-specs {
  margin-bottom: 32px;
}

.spec-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 0;
  border-bottom: 1px solid var(--color-border-light);
}

.spec-item:last-of-type {
  border-bottom: none;
}

.spec-label {
  color: var(--color-text-secondary);
  font-size: 0.95rem;
}

.spec-value {
  font-weight: 500;
}

.spec-value.excellent {
  color: #2D7A5A;
}

.spec-value.good {
  color: var(--color-accent-primary);
}

.spec-value.fair {
  color: #B8860B;
}

.spec-value.poor {
  color: #C94A4A;
}

.spec-value.seller {
  display: flex;
  align-items: center;
  gap: 8px;
}

.seller-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--color-accent-secondary);
  color: var(--color-accent-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 600;
}

.product-actions {
  display: flex;
  gap: 16px;
  margin-bottom: 32px;
}

.btn-large {
  flex: 1;
  padding: 16px 24px;
  font-size: 1rem;
}

.product-description {
  background: var(--color-bg-secondary);
  padding: 24px;
  border-radius: var(--radius-md);
}

.product-description h3 {
  font-size: 1.125rem;
  margin-bottom: 12px;
}

.product-description p {
  color: var(--color-text-secondary);
  line-height: 1.7;
}

/* Модальное окно */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 24px;
}

.modal {
  background: var(--color-bg-secondary);
  padding: 32px;
  border-radius: var(--radius-md);
  max-width: 400px;
  width: 100%;
  position: relative;
  box-shadow: var(--shadow-lg);
}

.modal-close {
  position: absolute;
  top: 16px;
  right: 16px;
  font-size: 1.5rem;
  color: var(--color-text-muted);
  transition: color 0.2s ease;
}

.modal-close:hover {
  color: var(--color-text-primary);
}

.modal h3 {
  font-size: 1.25rem;
  margin-bottom: 20px;
}

.contact-info p {
  margin-bottom: 12px;
  color: var(--color-text-secondary);
}

.contact-note {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid var(--color-border-light);
}

@media (max-width: 768px) {
  .product-content {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .product-gallery {
    position: static;
  }

  .product-name {
    font-size: 1.5rem;
  }

  .product-actions {
    flex-direction: column;
  }

  .btn-large {
    width: 100%;
  }

  .product-badges {
    justify-content: center;
  }

  .product-price-block {
    text-align: center;
  }

  .price-value {
    font-size: 1.5rem;
  }
}

@media (max-width: 480px) {
  .product-page {
    padding: 20px 0;
  }

  .product-name {
    font-size: 1.25rem;
  }

  .main-image {
    border-radius: var(--radius-sm);
  }

  .product-specs {
    padding: 0 8px;
  }

  .spec-item {
    padding: 12px 0;
  }
}

.not-found {
  text-align: center;
  padding: 80px 24px;
}

.not-found-icon {
  font-size: 5rem;
  display: block;
  margin-bottom: 24px;
}

.not-found h2 {
  font-size: 1.75rem;
  margin-bottom: 12px;
}

.not-found p {
  color: var(--color-text-secondary);
  margin-bottom: 24px;
}

/* Модальное окно для просмотра изображения */
.image-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
  padding: 20px;
}

.image-modal {
  position: relative;
  max-width: 90vw;
  max-height: 90vh;
  background: var(--color-bg-secondary);
  border-radius: var(--radius-md);
  padding: 16px;
  box-shadow: var(--shadow-lg);
}

.image-modal-close {
  position: absolute;
  top: -12px;
  right: -12px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--color-bg-primary);
  border: none;
  color: var(--color-text-primary);
  font-size: 1.5rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1;
  transition: all 0.2s ease;
}

.image-modal-close:hover {
  background: var(--color-accent-primary);
  color: white;
}

.modal-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.9);
  border: none;
  color: var(--color-text-primary);
  font-size: 2rem;
  font-weight: 300;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
  transition: all 0.2s ease;
}

.modal-nav:hover {
  background: white;
  color: var(--color-accent-primary);
}

.modal-nav-prev {
  left: -60px;
}

.modal-nav-next {
  right: -60px;
}

.image-modal-img {
  max-width: 100%;
  max-height: 80vh;
  object-fit: contain;
  border-radius: var(--radius-sm);
}

.image-modal-caption {
  text-align: center;
  margin-top: 12px;
  font-size: 0.95rem;
  color: var(--color-text-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-wrap: wrap;
}

.image-counter {
  color: var(--color-text-muted);
  font-size: 0.85rem;
}
</style>
