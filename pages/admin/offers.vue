<template>
  <div class="offers-page">
    <div class="admin-page-container">
      <div class="page-header">
        <div>
          <h1 class="page-title">Предложенные товары</h1>
          <p class="page-subtitle">{{ offers.length }} предложений на модерации</p>
        </div>
      </div>

      <div class="offers-table-container" v-if="offers.length > 0">
      <table class="offers-table">
        <thead>
          <tr>
            <th>Изображение</th>
            <th>Название</th>
            <th>Тип</th>
            <th>Цена</th>
            <th>Состояние</th>
            <th>Продавец</th>
            <th>Контакты</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="offer in offers" :key="offer.id">
            <td>
              <div
                class="offer-image-thumb"
                @click="openImageModal(offer.images?.[0]?.id, offer)"
                v-if="offer.images?.length > 0"
              >
                <img :src="`/api/admin/offer-images/${offer.images[0].id}`" :alt="offer.name" class="offer-thumb" />
                <span class="image-count" v-if="offer.images.length > 1">+{{ offer.images.length - 1 }}</span>
              </div>
              <div class="offer-thumb-placeholder" v-else>📷</div>
            </td>
            <td>
              <div class="offer-name">{{ offer.name }}</div>
              <div class="offer-year">{{ offer.year }} г.</div>
            </td>
            <td>
              <span class="badge" :class="[offer.type]">
                {{ offer.type === "coin" ? "Монета" : "Купюра" }}
              </span>
            </td>
            <td>{{ formatPrice(offer.price) }} ₽</td>
            <td>
              <span class="condition" :class="[offer.condition]">
                {{ conditionLabels[offer.condition] }}
              </span>
            </td>
            <td>{{ offer.seller_name }}</td>
            <td class="contacts-cell">
              <div class="contact-row">📞 {{ offer.seller_phone }}</div>
              <div class="contact-row">✉️ {{ offer.seller_email }}</div>
            </td>
            <td>
              <div class="actions">
                <button @click="acceptOffer(offer.id)" class="btn-accept" title="Принять">✓</button>
                <button @click="rejectOffer(offer.id)" class="btn-reject" title="Отклонить">✕</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="empty-state" v-else>
      <span class="empty-icon">📭</span>
      <h3>Нет предложений</h3>
      <p>Пользователи ещё не предлагали товары на модерацию</p>
    </div>
    </div>

    <!-- Модальное окно для просмотра изображений -->
    <div class="image-modal-overlay" v-if="showImageModal" @click="closeImageModal">
      <div class="image-modal" @click.stop>
        <button class="modal-close" @click="closeImageModal">×</button>

        <!-- Кнопка влево -->
        <button class="modal-nav modal-nav-prev" @click="prevImage" v-if="currentOfferImages.length > 1">‹</button>

        <img :src="currentImageUrl" :alt="currentOffer.name" class="modal-image" v-if="currentImageUrl" />

        <!-- Кнопка вправо -->
        <button class="modal-nav modal-nav-next" @click="nextImage" v-if="currentOfferImages.length > 1">›</button>

        <div class="modal-caption">
          {{ currentOffer.name }}
          <span class="image-counter" v-if="currentOfferImages.length > 1">
            ({{ currentImageIndex + 1 }} / {{ currentOfferImages.length }})
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({
  layout: "admin",
});

const router = useRouter();
const offers = ref([]);
const showImageModal = ref(false);
const currentImageUrl = ref("");
const currentOffer = ref({ name: "", images: [] });
const currentOfferImages = ref([]);
const currentImageIndex = ref(0);

const conditionLabels = {
  excellent: "Отличное",
  good: "Хорошее",
  fair: "Удовл.",
  poor: "Плохое",
};

const formatPrice = (price) => {
  return new Intl.NumberFormat("ru-RU").format(price || 0);
};

const openImageModal = (imageId, offerData) => {
  if (imageId && offerData?.images?.length > 0) {
    currentOffer.value = offerData;
    currentOfferImages.value = offerData.images;
    const index = offerData.images.findIndex((img) => img.id === imageId);
    currentImageIndex.value = index >= 0 ? index : 0;
    updateCurrentImage();
    showImageModal.value = true;
  }
};

const updateCurrentImage = () => {
  const image = currentOfferImages.value[currentImageIndex.value];
  if (image) {
    currentImageUrl.value = `/api/admin/offer-images/${image.id}`;
  }
};

const prevImage = () => {
  if (currentImageIndex.value > 0) {
    currentImageIndex.value--;
    updateCurrentImage();
  }
};

const nextImage = () => {
  if (currentImageIndex.value < currentOfferImages.value.length - 1) {
    currentImageIndex.value++;
    updateCurrentImage();
  }
};

const closeImageModal = () => {
  showImageModal.value = false;
  currentImageUrl.value = "";
  currentOfferImages.value = [];
  currentImageIndex.value = 0;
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

onMounted(() => {
  loadOffers();
  window.addEventListener("keydown", handleKeyboard);
});

onUnmounted(() => {
  window.removeEventListener("keydown", handleKeyboard);
});

const loadOffers = async () => {
  try {
    const data = await $fetch("/api/admin/offers");
    offers.value = Array.isArray(data) ? data : [];
  } catch (e) {
    console.error("Ошибка загрузки предложений:", e);
    offers.value = [];
  }
};

const acceptOffer = async (id) => {
  if (!confirm("Принять это предложение и добавить в каталог?")) return;

  try {
    await $fetch("/api/admin/offers/accept", {
      method: "POST",
      body: { id },
    });
    offers.value = offers.value.filter((o) => o.id !== id);
    alert("Предложение принято и добавлено в каталог");
  } catch (e) {
    alert("Ошибка при принятии предложения");
  }
};

const rejectOffer = async (id) => {
  if (!confirm("Отклонить это предложение?")) return;

  try {
    await $fetch("/api/admin/offers", {
      method: "DELETE",
      body: { id },
    });
    offers.value = offers.value.filter((o) => o.id !== id);
  } catch (e) {
    alert("Ошибка при отклонении");
  }
};

onMounted(() => {
  loadOffers();
});
</script>

<style scoped>
.offers-page {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 24px;
}

.admin-page-container {
  margin-top: 24px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 32px;
  gap: 16px;
}

.page-title {
  font-size: 1.75rem;
  font-weight: 700;
  margin-bottom: 4px;
}

.page-subtitle {
  color: var(--color-text-secondary);
}

.offers-table-container {
  background: var(--color-bg-secondary);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
  overflow: hidden;
}

.offers-table {
  width: 100%;
  border-collapse: collapse;
}

.offers-table th {
  background: var(--color-bg-accent);
  padding: 14px 16px;
  text-align: left;
  font-weight: 600;
  font-size: 0.85rem;
  color: var(--color-text-secondary);
  border-bottom: 2px solid var(--color-border);
}

.offers-table td {
  padding: 16px;
  border-bottom: 1px solid var(--color-border-light);
  vertical-align: middle;
}

.offers-table tbody tr:hover {
  background: var(--color-bg-accent);
}

.offer-name {
  font-weight: 500;
  margin-bottom: 4px;
}

.offer-year {
  font-size: 0.85rem;
  color: var(--color-text-muted);
}

.badge {
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
}

.badge.coin {
  background: var(--color-accent-gold);
  color: #8b6914;
}

.badge.banknote {
  background: var(--color-accent-primary);
  color: white;
}

.condition {
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 500;
}

.condition.excellent {
  background: #e8f8f0;
  color: #2d7a5a;
}

.condition.good {
  background: var(--color-bg-accent);
  color: var(--color-accent-primary);
}

.condition.fair {
  background: #fff4e5;
  color: #b8860b;
}

.condition.poor {
  background: #fde8e8;
  color: #c94a4a;
}

.contacts-cell {
  font-size: 0.85rem;
}

.contact-row {
  margin-bottom: 4px;
  white-space: nowrap;
}

.contact-row:last-child {
  margin-bottom: 0;
}

.actions {
  display: flex;
  gap: 8px;
}

.btn-accept,
.btn-reject {
  width: 32px;
  height: 32px;
  border: none;
  border-radius: var(--radius-sm);
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.btn-accept {
  background: #e8f8f0;
  color: #2d7a5a;
}

.btn-accept:hover {
  background: #2d7a5a;
  color: white;
}

.btn-reject {
  background: #fde8e8;
  color: #c94a4a;
}

.btn-reject:hover {
  background: #c94a4a;
  color: white;
}

.empty-state {
  text-align: center;
  padding: 80px 24px;
  background: var(--color-bg-secondary);
  border-radius: var(--radius-md);
}

.empty-icon {
  font-size: 4rem;
  display: block;
  margin-bottom: 16px;
}

.empty-state h3 {
  font-size: 1.25rem;
  margin-bottom: 8px;
}

.empty-state p {
  color: var(--color-text-secondary);
}

@media (max-width: 1024px) {
  .offers-table-container {
    overflow-x: auto;
  }

  .offers-table {
    min-width: 1000px;
  }
}

@media (max-width: 768px) {
  .page-header {
    flex-direction: column;
  }

  .offers-table-container {
    padding: 16px;
  }

  .modal-nav {
    width: 40px;
    height: 40px;
    font-size: 1.5rem;
  }

  .modal-nav-prev {
    left: 10px;
  }

  .modal-nav-next {
    right: 10px;
  }
}

/* Изображения предложений */
.offer-image-thumb {
  position: relative;
  width: 60px;
  height: 60px;
  border-radius: var(--radius-sm);
  overflow: hidden;
  cursor: pointer;
  background: var(--color-bg-accent);
}

.offer-thumb {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.image-count {
  position: absolute;
  bottom: 2px;
  right: 2px;
  background: rgba(0, 0, 0, 0.7);
  color: white;
  font-size: 0.65rem;
  font-weight: 600;
  padding: 2px 4px;
  border-radius: 4px;
}

.offer-thumb-placeholder {
  width: 60px;
  height: 60px;
  border-radius: var(--radius-sm);
  background: var(--color-bg-accent);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
}

/* Модальное окно для просмотра изображений */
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
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.image-counter {
  color: var(--color-text-muted);
  font-size: 0.85rem;
}
</style>
