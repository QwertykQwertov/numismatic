<template>
  <div class="catalog">
    <div class="container">
      <!-- Заголовок -->
      <div class="catalog-header">
        <div class="catalog-header-content">
          <div>
            <h1 class="page-title">Каталог</h1>
            <p class="page-subtitle">
              {{ totalProducts }} лотов в каталоге
            </p>
          </div>
          <button class="filters-toggle" @click="showFilters = !showFilters">
            <span>Фильтры</span>
            <span class="filters-toggle-icon">{{ showFilters ? '✕' : '⚙' }}</span>
          </button>
        </div>
      </div>

      <div class="catalog-content">
        <!-- Overlay для мобильных -->
        <div class="filters-overlay" v-if="showFilters" @click="showFilters = false"></div>

        <!-- Фильтры -->
        <aside class="filters" :class="{ 'filters-open': showFilters }">
          <div class="filters-header">
            <h3>Фильтры</h3>
            <button class="filters-close" @click="showFilters = false">✕</button>
          </div>
          <div class="filter-section">
            <h3 class="filter-title">Тип</h3>
            <div class="filter-options">
              <label class="filter-option">
                <input
                  type="checkbox"
                  v-model="filters.types"
                  value="coin"
                />
                <span>Монеты</span>
              </label>
              <label class="filter-option">
                <input
                  type="checkbox"
                  v-model="filters.types"
                  value="banknote"
                />
                <span>Купюры</span>
              </label>
            </div>
          </div>

          <div class="filter-section">
            <h3 class="filter-title">Период</h3>
            <div class="filter-options">
              <label class="filter-option">
                <input
                  type="checkbox"
                  v-model="filters.periods"
                  value="imperial"
                />
                <span>Российская империя</span>
              </label>
              <label class="filter-option">
                <input
                  type="checkbox"
                  v-model="filters.periods"
                  value="soviet"
                />
                <span>СССР</span>
              </label>
              <label class="filter-option">
                <input
                  type="checkbox"
                  v-model="filters.periods"
                  value="modern"
                />
                <span>Современные</span>
              </label>
            </div>
          </div>

          <div class="filter-section">
            <h3 class="filter-title">Состояние</h3>
            <div class="filter-options">
              <label class="filter-option">
                <input
                  type="checkbox"
                  v-model="filters.conditions"
                  value="excellent"
                />
                <span>Отличное</span>
              </label>
              <label class="filter-option">
                <input
                  type="checkbox"
                  v-model="filters.conditions"
                  value="good"
                />
                <span>Хорошее</span>
              </label>
              <label class="filter-option">
                <input
                  type="checkbox"
                  v-model="filters.conditions"
                  value="fair"
                />
                <span>Удовл.</span>
              </label>
            </div>
          </div>

          <div class="filter-section">
            <h3 class="filter-title">Цена</h3>
            <div class="price-range">
              <input
                type="number"
                v-model="filters.priceMin"
                placeholder="От"
                class="price-input"
              />
              <input
                type="number"
                v-model="filters.priceMax"
                placeholder="До"
                class="price-input"
              />
            </div>
          </div>

          <div class="filter-section">
            <label class="filter-option rare-only">
              <input
                type="checkbox"
                v-model="filters.rareOnly"
              />
              <span>★ Только редкие</span>
            </label>
          </div>

          <button class="btn btn-primary apply-filters" @click="applyFilters">
            Применить
          </button>
        </aside>

        <!-- Товары -->
        <main class="products-section">
          <div class="products-header">
            <div class="sort-options">
              <span>Сортировка:</span>
              <select v-model="sortBy" class="sort-select">
                <option value="newest">Сначала новые</option>
                <option value="price-asc">По цене (возрастание)</option>
                <option value="price-desc">По цене (убывание)</option>
                <option value="name">По названию</option>
              </select>
            </div>
          </div>

          <div class="products-grid" v-if="filteredProducts.length > 0">
            <ProductCard
              v-for="product in filteredProducts"
              :key="product.id"
              :product="product"
            />
          </div>

          <div class="empty-state" v-else>
            <span class="empty-icon">🔍</span>
            <h3>Ничего не найдено</h3>
            <p>Попробуйте изменить параметры фильтрации</p>
          </div>
        </main>
      </div>
    </div>
  </div>
</template>

<script setup>
const route = useRoute();
const products = ref([]);
const showFilters = ref(false);

const filters = ref({
  types: [],
  periods: [],
  conditions: [],
  priceMin: null,
  priceMax: null,
  rareOnly: false
});

const sortBy = ref('newest');

// Применение фильтров из URL параметров
const applyFiltersFromQuery = () => {
  const query = route.query;
  
  if (query.type) {
    const types = Array.isArray(query.type) ? query.type : [query.type];
    filters.value.types = types;
  }
  
  if (query.period) {
    const periods = Array.isArray(query.period) ? query.period : [query.period];
    filters.value.periods = periods;
  }
  
  if (query.condition) {
    const conditions = Array.isArray(query.condition) ? query.condition : [query.condition];
    filters.value.conditions = conditions;
  }
  
  if (query.rare === 'true') {
    filters.value.rareOnly = true;
  }
  
  if (query.priceMin) {
    filters.value.priceMin = Number(query.priceMin);
  }
  
  if (query.priceMax) {
    filters.value.priceMax = Number(query.priceMax);
  }
};

// Загрузка товаров из API
const loadProducts = async () => {
  try {
    const data = await $fetch('/api/products');
    products.value = Array.isArray(data) ? data : [];
  } catch (e) {
    console.error('Ошибка загрузки товаров:', e);
    products.value = [];
  }
};

onMounted(() => {
  applyFiltersFromQuery();
  loadProducts();
});

// Следим за изменениями query параметров
watch(() => route.query, () => {
  applyFiltersFromQuery();
}, { deep: true });

const filteredProducts = computed(() => {
  const productsList = Array.isArray(products.value) ? products.value : [];
  let result = [...productsList];

  // Фильтр по типу
  if (filters.value.types.length > 0) {
    result = result.filter(p => filters.value.types.includes(p.type));
  }

  // Фильтр по периоду
  if (filters.value.periods.length > 0) {
    result = result.filter(p => filters.value.periods.includes(p.period));
  }

  // Фильтр по состоянию
  if (filters.value.conditions.length > 0) {
    result = result.filter(p => filters.value.conditions.includes(p.condition));
  }

  // Фильтр по цене
  if (filters.value.priceMin !== null) {
    result = result.filter(p => p.price >= filters.value.priceMin);
  }
  if (filters.value.priceMax !== null) {
    result = result.filter(p => p.price <= filters.value.priceMax);
  }

  // Только редкие
  if (filters.value.rareOnly) {
    result = result.filter(p => p.isRare);
  }

  // Сортировка
  switch (sortBy.value) {
    case 'price-asc':
      result.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      result.sort((a, b) => b.price - a.price);
      break;
    case 'name':
      result.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'newest':
    default:
      result.sort((a, b) => b.id - a.id);
  }

  return result;
});

const totalProducts = computed(() => {
  return Array.isArray(products.value) ? products.value.length : 0;
});

const applyFilters = () => {
  // Фильтры применяются реактивно
};
</script>

<style scoped>
.catalog {
  padding: 40px 0;
  min-height: calc(100vh - 200px);
}

.catalog-header {
  margin-bottom: 32px;
}

.catalog-header-content {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
}

.page-title {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 8px;
}

.page-subtitle {
  color: var(--color-text-secondary);
}

.filters-toggle {
  display: none;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.filters-toggle:hover {
  border-color: var(--color-accent-primary);
}

.filters-toggle-icon {
  font-size: 1.2rem;
}

.catalog-content {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 32px;
}

.filters-overlay {
  display: none;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 999;
}

.filters-header {
  display: none;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--color-border);
}

.filters-header h3 {
  font-size: 1.25rem;
  margin: 0;
}

.filters-close {
  width: 32px;
  height: 32px;
  border: none;
  background: var(--color-bg-accent);
  border-radius: 50%;
  font-size: 1.2rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.filters {
  background: var(--color-bg-secondary);
  padding: 24px;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
  height: fit-content;
  position: sticky;
  top: 100px;
}

.filter-section {
  margin-bottom: 24px;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--color-border-light);
}

.filter-section:last-of-type {
  border-bottom: none;
  margin-bottom: 0;
  padding-bottom: 0;
}

.filter-title {
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 12px;
}

.filter-options {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.filter-option {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  font-size: 0.95rem;
  color: var(--color-text-secondary);
}

.filter-option input[type="checkbox"] {
  width: 18px;
  height: 18px;
  accent-color: var(--color-accent-primary);
}

.price-range {
  display: flex;
  gap: 8px;
  min-width: 0;
}

.price-input {
  flex: 1;
  min-width: 0;
  padding: 8px 10px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-family: inherit;
  font-size: 0.85rem;
}

.price-input:focus {
  outline: none;
  border-color: var(--color-accent-primary);
}

.rare-only {
  font-weight: 500;
  color: var(--color-text-primary);
}

.apply-filters {
  width: 100%;
  margin-top: 16px;
}

.products-section {
  min-width: 0;
}

.products-header {
  margin-bottom: 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.sort-options {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--color-text-secondary);
}

.sort-select {
  padding: 10px 16px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-family: inherit;
  font-size: 0.95rem;
  background: var(--color-bg-secondary);
  cursor: pointer;
}

.sort-select:focus {
  outline: none;
  border-color: var(--color-accent-primary);
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.empty-state {
  text-align: center;
  padding: 80px 24px;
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
  .products-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .catalog-header-content {
    flex-direction: column;
    gap: 12px;
  }

  .filters-toggle {
    display: flex;
  }

  .filters-overlay {
    display: block;
  }

  .filters-header {
    display: flex;
  }

  .catalog-content {
    grid-template-columns: 1fr;
  }

  .filters {
    position: fixed;
    top: 0;
    left: -100%;
    width: 85%;
    max-width: 320px;
    height: 100vh;
    z-index: 1000;
    transition: left 0.3s ease;
    overflow-y: auto;
    box-shadow: var(--shadow-lg);
    padding: 20px;
  }

  .filters-open {
    left: 0;
  }

  .products-grid {
    grid-template-columns: 1fr;
  }

  .page-title {
    font-size: 1.5rem;
  }
}

@media (max-width: 480px) {
  .filters {
    width: 100%;
    max-width: none;
  }

  .products-header {
    flex-direction: column;
    gap: 12px;
  }

  .sort-options {
    width: 100%;
  }

  .sort-select {
    width: 100%;
  }
}
</style>
