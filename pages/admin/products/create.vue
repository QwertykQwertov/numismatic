<template>
  <div class="product-form-page">
    <div class="page-header">
      <h1 class="page-title">Новый лот</h1>
      <button @click="goBack" class="btn btn-secondary">← Назад</button>
    </div>
    <ProductForm @saved="onSaved" />
  </div>
</template>

<script setup>
import ProductForm from '~/components/admin/ProductForm.vue';

definePageMeta({
  layout: 'admin'
});

const router = useRouter();

const goBack = () => {
  router.back();
};

const onSaved = () => {
  router.push('/admin/products');
};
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
</style>
