<template>
  <form @submit.prevent="submitForm" class="product-form">
    <div class="form-grid">
      <!-- Основная информация -->
      <div class="form-section">
        <h3 class="section-title">Основная информация</h3>

        <div class="form-group">
          <label class="form-label">Название *</label>
          <input
            type="text"
            v-model="form.name"
            class="form-input"
            placeholder="1 рубль 1801 года Александр I"
            required
          />
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Год *</label>
            <input
              type="text"
              v-model="form.year"
              class="form-input"
              placeholder="1801"
              required
            />
          </div>

          <div class="form-group">
            <label class="form-label">Тип *</label>
            <select v-model="form.type" class="form-select" required>
              <option value="coin">Монета</option>
              <option value="banknote">Купюра</option>
            </select>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Период *</label>
            <select v-model="form.period" class="form-select" required>
              <option value="imperial">Российская империя</option>
              <option value="soviet">СССР</option>
              <option value="modern">Современная Россия</option>
              <option value="foreign">Иностранный</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Состояние *</label>
            <select v-model="form.condition" class="form-select" required>
              <option value="excellent">Отличное</option>
              <option value="good">Хорошее</option>
              <option value="fair">Удовл.</option>
              <option value="poor">Плохое</option>
            </select>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Цена (₽) *</label>
            <input
              type="number"
              v-model="form.price"
              class="form-input"
              placeholder="50000"
              required
            />
          </div>

          <div class="form-group checkbox-group">
            <label class="checkbox-label">
              <input type="checkbox" v-model="form.isRare" />
              <span>Редкий экземпляр</span>
            </label>
          </div>
        </div>
      </div>

      <!-- Контакты продавца -->
      <div class="form-section">
        <h3 class="section-title">Контакты продавца</h3>

        <div class="form-group">
          <label class="form-label">Имя *</label>
          <input
            type="text"
            v-model="form.seller"
            class="form-input"
            placeholder="Иван Петров"
            required
          />
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Телефон</label>
            <input
              type="tel"
              v-model="form.phone"
              class="form-input"
              placeholder="+7 (999) 123-45-67"
            />
          </div>

          <div class="form-group">
            <label class="form-label">Email</label>
            <input
              type="email"
              v-model="form.email"
              class="form-input"
              placeholder="email@example.com"
            />
          </div>
        </div>
      </div>

      <!-- Описание -->
      <div class="form-section full-width">
        <h3 class="section-title">Описание</h3>
        <textarea
          v-model="form.description"
          class="form-textarea"
          rows="4"
          placeholder="Расскажите подробнее о лоте..."
        ></textarea>
      </div>

      <!-- Изображения -->
      <div class="form-section full-width">
        <h3 class="section-title">Изображения</h3>

        <div class="upload-area" @dragover.prevent @drop.prevent="handleDrop">
          <input
            type="file"
            ref="fileInput"
            accept="image/*"
            multiple
            @change="handleFileSelect"
            class="file-input"
          />
          <div class="upload-placeholder" v-if="!uploading && form.images.length === 0">
            <span class="upload-icon">📷</span>
            <p>Перетащите фото сюда или <button type="button" @click="$refs.fileInput.click()">выберите файлы</button></p>
          </div>
          <div class="uploading" v-if="uploading">
            <span class="spinner"></span>
            <p>Загрузка...</p>
          </div>
          <div class="uploaded-images" v-if="activeImages.length > 0">
            <div v-for="(image, index) in activeImages" :key="image.id || index" class="uploaded-image">
              <img :src="getImageSrc(image)" :alt="`Фото ${index + 1}`" />
              <button type="button" class="remove-image" @click="removeImageByIndex(form.images.indexOf(image))">×</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="form-actions">
      <button type="submit" class="btn btn-primary" :disabled="submitting">
        {{ submitting ? 'Сохранение...' : 'Сохранить' }}
      </button>
    </div>
  </form>
</template>

<script setup>
const props = defineProps({
  product: {
    type: Object,
    default: null
  },
  isEdit: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['saved']);

const form = ref({
  id: null,
  name: '',
  year: '',
  type: 'coin',
  period: 'imperial',
  price: null,
  condition: 'good',
  isRare: false,
  seller: '',
  phone: '',
  email: '',
  description: '',
  images: []
});

const uploading = ref(false);
const submitting = ref(false);

// Вычисляемое свойство для активных (не удалённых) изображений
const activeImages = computed(() => form.value.images.filter(img => !img.deleted));

// Инициализация формы при редактировании
watch(() => props.product, (newProduct) => {
  console.log('ProductForm: props.product изменился', newProduct);
  if (newProduct) {
    form.value = {
      id: newProduct.id,
      name: newProduct.name,
      year: newProduct.year,
      type: newProduct.type,
      period: newProduct.period,
      price: newProduct.price,
      condition: newProduct.condition,
      isRare: !!newProduct.isRare,
      seller: newProduct.seller,
      phone: newProduct.phone || '',
      email: newProduct.email || '',
      description: newProduct.description || '',
      images: newProduct.images?.map(img => ({
        id: img.id,
        filename: img.filename,
        mimetype: img.mimetype,
        existing: true,
        deleted: false
      })) || []
    };
    console.log('ProductForm: form.value установлен', form.value);
  }
}, { immediate: true });

const handleFileSelect = (event) => {
  const files = Array.from(event.target.files);
  uploadFiles(files);
};

const handleDrop = (event) => {
  const files = Array.from(event.dataTransfer.files);
  uploadFiles(files);
};

const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

const uploadFiles = async (files) => {
  if (files.length === 0) return;

  uploading.value = true;

  try {
    for (const file of files) {
      const base64Data = await fileToBase64(file);
      form.value.images.push({
        filename: file.name,
        mimetype: file.type,
        data: base64Data
      });
    }
  } catch (e) {
    console.error('Ошибка обработки файлов:', e);
    alert('Ошибка обработки файлов');
  } finally {
    uploading.value = false;
  }
};

const removeImageByIndex = (index) => {
  const image = form.value.images[index];
  // Если изображение существующее (с сервера), помечаем его на удаление
  if (image.existing && image.id) {
    image.deleted = true;
  } else {
    // Новое изображение просто удаляем из массива
    form.value.images.splice(index, 1);
  }
};

const getImageSrc = (image) => {
  if (image.existing && image.id) {
    return `/api/uploads/${image.id}`;
  }
  return image.data;
};

const submitForm = async () => {
  submitting.value = true;

  try {
    if (props.isEdit) {
      await $fetch('/api/products', {
        method: 'PUT',
        body: form.value
      });
    } else {
      const result = await $fetch('/api/products', {
        method: 'POST',
        body: form.value
      });
      emit('saved', result);
      return;
    }

    emit('saved');
  } catch (e) {
    alert('Ошибка сохранения: ' + (e.data?.message || e.message));
  } finally {
    submitting.value = false;
  }
};
</script>

<style scoped>
.product-form {
  background: var(--color-bg-secondary);
  border-radius: var(--radius-md);
  padding: 32px;
  box-shadow: var(--shadow-sm);
}

.form-grid {
  display: grid;
  gap: 32px;
}

.form-section {
  padding-bottom: 24px;
  border-bottom: 1px solid var(--color-border-light);
}

.form-section:last-of-type {
  border-bottom: none;
}

.form-section.full-width {
  grid-column: 1 / -1;
}

.section-title {
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 20px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.form-group {
  margin-bottom: 16px;
}

.form-label {
  display: block;
  font-weight: 500;
  margin-bottom: 8px;
}

.form-input,
.form-select,
.form-textarea {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-family: inherit;
  font-size: 1rem;
  transition: border-color 0.2s ease;
}

.form-input:focus,
.form-select:focus,
.form-textarea:focus {
  outline: none;
  border-color: var(--color-accent-primary);
}

.form-textarea {
  resize: vertical;
  min-height: 100px;
}

.checkbox-group {
  display: flex;
  align-items: center;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}

.checkbox-label input {
  width: 18px;
  height: 18px;
  accent-color: var(--color-accent-primary);
}

.upload-area {
  border: 2px dashed var(--color-border);
  border-radius: var(--radius-md);
  padding: 32px;
  text-align: center;
  transition: border-color 0.2s ease;
}

.upload-area:hover {
  border-color: var(--color-accent-secondary);
}

.file-input {
  display: none;
}

.upload-placeholder button {
  color: var(--color-accent-primary);
  background: none;
  border: none;
  cursor: pointer;
  text-decoration: underline;
  font-family: inherit;
}

.upload-icon {
  font-size: 3rem;
  display: block;
  margin-bottom: 12px;
}

.uploading {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.spinner {
  width: 32px;
  height: 32px;
  border: 3px solid var(--color-border);
  border-top-color: var(--color-accent-primary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.uploaded-images {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 12px;
}

.uploaded-image {
  position: relative;
  aspect-ratio: 1;
  border-radius: var(--radius-sm);
  overflow: hidden;
}

.uploaded-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.remove-image {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.6);
  color: white;
  border: none;
  cursor: pointer;
  font-size: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.form-actions {
  margin-top: 32px;
  display: flex;
  justify-content: flex-end;
  gap: 16px;
}

@media (max-width: 768px) {
  .form-row {
    grid-template-columns: 1fr;
  }

  .product-form {
    padding: 20px;
  }
}
</style>
