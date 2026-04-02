<template>
  <div class="products-page">
    <div class="admin-page-container">
      <div class="page-header">
        <div>
          <h1 class="page-title">Управление лотами</h1>
          <p class="page-subtitle">{{ products.length }} лотов в каталоге</p>
        </div>
        <NuxtLink to="/admin/products/create" class="btn btn-primary">
          ➕ Создать лот
        </NuxtLink>
      </div>

      <div class="products-table-container">
      <table class="products-table">
        <thead>
          <tr>
            <th>Изображение</th>
            <th>Название</th>
            <th>Тип</th>
            <th>Цена</th>
            <th>Состояние</th>
            <th>Продавец</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="product in products" :key="product.id">
            <td>
              <img :src="getImageUrl(product.images?.[0]?.id)" :alt="product.name" class="product-thumb" v-if="product.images?.length > 0" />
              <div class="product-thumb-placeholder" v-else>🪙</div>
            </td>
            <td>
              <div class="product-name">{{ product.name }}</div>
              <div class="product-year">{{ product.year }} г.</div>
            </td>
            <td>
              <span class="badge" :class="product.type">
                {{ product.type === 'coin' ? 'Монета' : 'Купюра' }}
              </span>
            </td>
            <td>{{ formatPrice(product.price) }} ₽</td>
            <td>
              <span class="condition" :class="product.condition">
                {{ conditionLabels[product.condition] }}
              </span>
            </td>
            <td>{{ product.seller }}</td>
            <td>
              <div class="actions">
                <button @click="editProduct(product.id)" class="btn-edit" title="Редактировать">
                  ✏️
                </button>
                <button @click="deleteProduct(product.id)" class="btn-delete" title="Удалить">
                  🗑️
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'admin'
});

const router = useRouter();
const products = ref([]);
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

const loadProducts = async () => {
  try {
    const data = await $fetch('/api/products');
    products.value = Array.isArray(data) ? data : [];
  } catch (e) {
    console.error('Ошибка загрузки товаров:', e);
    products.value = [];
  }
};

const editProduct = (id) => {
  router.push(`/admin/products/edit/${id}`);
};

const deleteProduct = async (id) => {
  if (!confirm('Вы уверены, что хотите удалить этот лот?')) return;

  try {
    await $fetch('/api/products', {
      method: 'DELETE',
      body: { id }
    });
    products.value = products.value.filter(p => p.id !== id);
  } catch (e) {
    alert('Ошибка при удалении');
  }
};

onMounted(() => {
  loadProducts();
});
</script>

<style scoped>
.products-page {
  max-width: 1200px;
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

.products-table-container {
  background: var(--color-bg-secondary);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
  overflow: hidden;
}

.products-table {
  width: 100%;
  border-collapse: collapse;
}

.products-table th {
  background: var(--color-bg-accent);
  padding: 14px 16px;
  text-align: left;
  font-weight: 600;
  font-size: 0.85rem;
  color: var(--color-text-secondary);
  border-bottom: 2px solid var(--color-border);
}

.products-table td {
  padding: 16px;
  border-bottom: 1px solid var(--color-border-light);
  vertical-align: middle;
}

.products-table tbody tr:hover {
  background: var(--color-bg-accent);
}

.product-thumb {
  width: 50px;
  height: 50px;
  object-fit: cover;
  border-radius: var(--radius-sm);
}

.product-thumb-placeholder {
  width: 50px;
  height: 50px;
  border-radius: var(--radius-sm);
  background: var(--color-bg-accent);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
}

.product-name {
  font-weight: 500;
  margin-bottom: 4px;
}

.product-year {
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
  color: #8B6914;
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
  background: #E8F8F0;
  color: #2D7A5A;
}

.condition.good {
  background: var(--color-bg-accent);
  color: var(--color-accent-primary);
}

.condition.fair {
  background: #FFF4E5;
  color: #B8860B;
}

.condition.poor {
  background: #FDE8E8;
  color: #C94A4A;
}

.actions {
  display: flex;
  gap: 8px;
}

.btn-edit,
.btn-delete {
  width: 32px;
  height: 32px;
  border: none;
  border-radius: var(--radius-sm);
  cursor: pointer;
  font-size: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.btn-edit {
  background: var(--color-bg-accent);
}

.btn-edit:hover {
  background: var(--color-accent-secondary);
}

.btn-delete {
  background: #FDE8E8;
}

.btn-delete:hover {
  background: #FCCFCF;
}

@media (max-width: 1024px) {
  .products-table-container {
    overflow-x: auto;
  }

  .products-table {
    min-width: 800px;
  }
}

@media (max-width: 768px) {
  .page-header {
    flex-direction: column;
  }

  .admin-content {
    padding: 16px;
  }
}
</style>
