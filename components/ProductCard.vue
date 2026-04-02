<template>
  <NuxtLink :to="`/product/${product.id}`" class="product-card">
    <div class="product-image">
      <img :src="getImageUrl(product.images?.[0]?.id)" :alt="product.name" v-if="product.images?.length > 0" />
      <div class="no-image-placeholder" v-else>
        <span>🪙</span>
      </div>
      <span class="product-type" :class="product.type">
        {{ product.type === 'coin' ? 'Монета' : 'Купюра' }}
      </span>
    </div>

    <div class="product-info">
      <h3 class="product-name">{{ product.name }}</h3>
      <p class="product-year">{{ product.year }}</p>

      <div class="product-meta">
        <span class="product-condition" :class="product.condition">
          {{ conditionLabels[product.condition] }}
        </span>
        <span class="product-rarity" v-if="product.isRare">
          ★ Редкая
        </span>
      </div>

      <div class="product-footer">
        <span class="product-price">{{ formatPrice(product.price) }} ₽</span>
      </div>
    </div>
  </NuxtLink>
</template>

<script setup>
const props = defineProps({
  product: {
    type: Object,
    required: true
  }
});

const conditionLabels = {
  excellent: 'Отличное',
  good: 'Хорошее',
  fair: 'Удовл.',
  poor: 'Плохое'
};

const formatPrice = (price) => {
  return new Intl.NumberFormat('ru-RU').format(price || 0);
};

const getImageUrl = (imageId) => {
  if (!imageId) return '';
  return `/api/uploads/${imageId}`;
};
</script>

<style scoped>
.product-card {
  background: var(--color-bg-secondary);
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  transition: all 0.3s ease;
  display: block;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
}

.product-image {
  position: relative;
  aspect-ratio: 1;
  overflow: hidden;
  background: linear-gradient(135deg, var(--color-bg-accent), var(--color-accent-gold));
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.product-card:hover .product-image img {
  transform: scale(1.05);
}

.no-image-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 4rem;
}

.product-type {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 6px 12px;
  border-radius: var(--radius-sm);
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
}

.product-type.coin {
  background: var(--color-accent-gold);
  color: #8B6914;
}

.product-type.banknote {
  background: var(--color-accent-primary);
  color: white;
}

.product-info {
  padding: 16px;
  display: flex;
  flex-direction: column;
  min-height: 140px;
}

.product-name {
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 4px;
  color: var(--color-text-primary);
  line-height: 1.4;
  min-height: 2.8rem;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.product-year {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  margin-bottom: 12px;
}

.product-meta {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
  min-height: 24px;
}

.product-condition {
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 500;
}

.product-condition.excellent {
  background: #E8F8F0;
  color: #2D7A5A;
}

.product-condition.good {
  background: var(--color-bg-accent);
  color: var(--color-accent-primary);
}

.product-condition.fair {
  background: #FFF4E5;
  color: #B8860B;
}

.product-condition.poor {
  background: #FDE8E8;
  color: #C94A4A;
}

.product-rarity {
  padding: 4px 8px;
  background: var(--color-accent-warm);
  color: #8B4513;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 500;
}

.product-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 12px;
  border-top: 1px solid var(--color-border-light);
  gap: 12px;
  margin-top: auto;
}

.product-price {
  font-size: 1rem;
  font-weight: 700;
  color: var(--color-text-primary);
  white-space: nowrap;
}

.product-image {
  cursor: pointer;
}

.product-image:hover {
  background: linear-gradient(135deg, var(--color-accent-gold), var(--color-bg-accent));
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

.product-image:hover .image-zoom-hint {
  opacity: 1;
}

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

.modal-close {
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

.modal-close:hover {
  background: var(--color-accent-primary);
  color: white;
}

.modal-image {
  max-width: 100%;
  max-height: 80vh;
  object-fit: contain;
  border-radius: var(--radius-sm);
}

.modal-caption {
  text-align: center;
  margin-top: 12px;
  font-size: 0.95rem;
  color: var(--color-text-secondary);
}
</style>
