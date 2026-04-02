<template>
  <div class="product-form-page">
    <div class="page-header">
      <h1 class="page-title">Редактировать лот</h1>
      <button @click="goBack" class="btn btn-secondary">← Назад</button>
    </div>

    <div v-if="loading" class="loading-state">
      <span class="loading-icon">⏳</span>
      <p>Загрузка данных...</p>
    </div>

    <div v-else-if="error" class="error-state">
      <span class="error-icon">⚠️</span>
      <p>{{ error }}</p>
      <p v-if="debugInfo" class="debug-info">{{ debugInfo }}</p>
      <NuxtLink to="/admin/products" class="btn btn-primary" style="margin-top: 16px;">
        К списку лотов
      </NuxtLink>
    </div>

    <div v-else-if="!product" class="error-state">
      <span class="error-icon">⚠️</span>
      <p>Товар не найден</p>
      <NuxtLink to="/admin/products" class="btn btn-primary" style="margin-top: 16px;">
        К списку лотов
      </NuxtLink>
    </div>

    <ProductForm v-else :product="product" :is-edit="true" @saved="onSaved" />
  </div>
</template>

<script setup>
import ProductForm from '~/components/admin/ProductForm.vue';

definePageMeta({
  layout: 'admin'
});

const route = useRoute();
const router = useRouter();
const product = ref(null);
const loading = ref(true);
const error = ref('');
const debugInfo = ref('');

const goBack = () => {
  router.push('/admin/products');
};

const onSaved = () => {
  router.push('/admin/products');
};

onMounted(async () => {
  const productId = route.params.id;

  if (!productId) {
    error.value = 'ID товара не указан';
    loading.value = false;
    return;
  }

  try {
    const url = `/api/products/${productId}`;
    console.log('Загрузка товара по URL:', url);
    const data = await $fetch(url);
    console.log('Полученные данные:', data);
    product.value = data;
  } catch (e) {
    console.error('Ошибка загрузки товара:', e);
    error.value = 'Ошибка загрузки товара';
    debugInfo.value = e.data?.message || e.message || 'Неизвестная ошибка';
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.product-form-page {
  max-width: 900px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
}

.page-title {
  font-size: 1.5rem;
  font-weight: 700;
}

.loading-state,
.error-state {
  text-align: center;
  padding: 60px 40px;
  background: var(--color-bg-secondary);
  border-radius: var(--radius-md);
}

.loading-icon,
.error-icon {
  font-size: 3rem;
  display: block;
  margin-bottom: 16px;
}

.loading-state p {
  color: var(--color-text-secondary);
}

.error-state {
  color: #C94A4A;
  background: #FDE8E8;
}

.error-state p {
  color: #C94A4A;
  font-size: 1.1rem;
  margin-bottom: 0;
}

.debug-info {
  font-size: 0.85rem;
  color: #888;
  margin-top: 8px;
}
</style>
