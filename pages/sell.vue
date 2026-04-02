<template>
  <div class="sell-page">
    <div class="container">
      <div class="sell-header">
        <h1 class="page-title">Предложить свой лот</h1>
        <p class="page-subtitle">
          Заполните форму, чтобы предложить монету или купюру на рассмотрение.
          После модерации ваш лот может быть добавлен в каталог.
        </p>
      </div>

      <div class="sell-content">
        <form class="sell-form" @submit.prevent="submitForm">
          <!-- Тип лота -->
          <div class="form-section">
            <h3 class="section-title-small">Тип лота</h3>
            <div class="type-selector">
              <button 
                type="button"
                class="type-option" 
                :class="{ active: form.type === 'coin' }"
                @click="form.type = 'coin'"
              >
                <span class="type-icon">🪙</span>
                <span>Монета</span>
              </button>
              <button 
                type="button"
                class="type-option" 
                :class="{ active: form.type === 'banknote' }"
                @click="form.type = 'banknote'"
              >
                <span class="type-icon">💵</span>
                <span>Купюра</span>
              </button>
            </div>
          </div>

          <!-- Основная информация -->
          <div class="form-section">
            <h3 class="section-title-small">Основная информация</h3>
            
            <div class="form-group">
              <label class="form-label">Название *</label>
              <input 
                type="text" 
                v-model="form.name"
                class="form-input"
                placeholder="Например: 1 рубль 1801 года Александр I"
                required
              />
            </div>

            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Год выпуска *</label>
                <input 
                  type="text" 
                  v-model="form.year"
                  class="form-input"
                  placeholder="1801"
                  required
                />
              </div>

              <div class="form-group">
                <label class="form-label">Период *</label>
                <select v-model="form.period" class="form-select" required>
                  <option value="">Выберите период</option>
                  <option value="imperial">Российская империя</option>
                  <option value="soviet">СССР</option>
                  <option value="modern">Современная Россия</option>
                  <option value="foreign">Иностранный</option>
                </select>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Состояние *</label>
              <div class="condition-selector">
                <button 
                  type="button"
                  class="condition-option"
                  :class="{ active: form.condition === 'excellent' }"
                  @click="form.condition = 'excellent'"
                >
                  Отличное
                </button>
                <button 
                  type="button"
                  class="condition-option"
                  :class="{ active: form.condition === 'good' }"
                  @click="form.condition = 'good'"
                >
                  Хорошее
                </button>
                <button 
                  type="button"
                  class="condition-option"
                  :class="{ active: form.condition === 'fair' }"
                  @click="form.condition = 'fair'"
                >
                  Удовл.
                </button>
                <button 
                  type="button"
                  class="condition-option"
                  :class="{ active: form.condition === 'poor' }"
                  @click="form.condition = 'poor'"
                >
                  Плохое
                </button>
              </div>
            </div>
          </div>

          <!-- Цена -->
          <div class="form-section">
            <h3 class="section-title-small">Цена</h3>
            <div class="form-group">
              <div class="price-input-group">
                <input 
                  type="number" 
                  v-model="form.price"
                  class="form-input price-input"
                  placeholder="50000"
                  required
                />
                <span class="currency">₽</span>
              </div>
              <p class="form-hint">Укажите реальную рыночную стоимость</p>
            </div>
          </div>

          <!-- Фотографии -->
          <div class="form-section">
            <h3 class="section-title-small">Фотографии</h3>
            <div class="upload-area" @dragover.prevent @drop.prevent="handleDrop">
              <input 
                type="file" 
                ref="fileInput"
                accept="image/*"
                multiple
                @change="handleFileSelect"
                class="file-input"
              />
              <div class="upload-placeholder" v-if="!form.images.length">
                <span class="upload-icon">📷</span>
                <p>Перетащите фото сюда или <button type="button" @click="$refs.fileInput.click()">выберите файлы</button></p>
                <span class="upload-hint">До 5 фотографий в хорошем качестве</span>
              </div>
              <div class="uploaded-images" v-else>
                <div 
                  v-for="(image, index) in form.images" 
                  :key="index"
                  class="uploaded-image"
                >
                  <img :src="image" :alt="`Фото ${index + 1}`" />
                  <button 
                    type="button" 
                    class="remove-image"
                    @click="removeImage(index)"
                  >
                    ×
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Описание -->
          <div class="form-section">
            <h3 class="section-title-small">Описание</h3>
            <div class="form-group">
              <textarea 
                v-model="form.description"
                class="form-textarea"
                rows="5"
                placeholder="Расскажите подробнее о вашем лоте: история, особенности, дефекты..."
              ></textarea>
            </div>
          </div>

          <!-- Контакты -->
          <div class="form-section">
            <h3 class="section-title-small">Контактная информация</h3>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Ваше имя *</label>
                <input 
                  type="text" 
                  v-model="form.seller"
                  class="form-input"
                  placeholder="Иван Петров"
                  required
                />
              </div>

              <div class="form-group">
                <label class="form-label">Телефон *</label>
                <input 
                  type="tel" 
                  v-model="form.phone"
                  class="form-input"
                  placeholder="+7 (999) 123-45-67"
                  required
                />
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Email *</label>
              <input 
                type="email" 
                v-model="form.email"
                class="form-input"
                placeholder="email@example.com"
                required
              />
            </div>
          </div>

          <!-- Согласие -->
          <div class="form-section">
            <label class="checkbox-label">
              <input type="checkbox" v-model="form.agreed" required />
              <span>
                Я согласен с <a href="#">правилами площадки</a> и даю согласие на обработку персональных данных
              </span>
            </label>
          </div>

          <!-- Кнопка отправки -->
          <button type="submit" class="btn btn-primary btn-submit" :disabled="isSubmitting">
            {{ isSubmitting ? 'Отправка...' : 'Разместить объявление' }}
          </button>
        </form>

        <!-- Инфо панель -->
        <aside class="info-panel">
          <div class="info-card">
            <h4>📋 Как предложить лот</h4>
            <ol class="info-steps">
              <li>Заполните форму с информацией о лоте</li>
              <li>Добавьте качественные фотографии</li>
              <li>Укажите контактные данные</li>
              <li>Дождитесь модерации (до 24 часов)</li>
              <li>При одобрении лот будет добавлен в каталог</li>
            </ol>
          </div>

          <div class="info-card">
            <h4>💡 Советы по оформлению</h4>
            <ul class="info-tips">
              <li>Делайте фото при хорошем освещении</li>
              <li>Честно указывайте все дефекты</li>
              <li>Изучите цены на похожие лоты в каталоге</li>
              <li>Подробно опишите историю предмета</li>
            </ul>
          </div>

          <div class="info-card support">
            <h4>Нужна помощь?</h4>
            <p>Наши специалисты помогут с оценкой и оформлением</p>
            <a href="tel:+79991234567" class="support-phone">+7 (999) 123-45-67</a>
          </div>
        </aside>
      </div>
    </div>
  </div>
</template>

<script setup>
const form = ref({
  type: 'coin',
  name: '',
  year: '',
  period: '',
  condition: 'good',
  price: null,
  images: [],
  description: '',
  seller: '',
  phone: '',
  email: '',
  agreed: false
});

const isSubmitting = ref(false);

const handleFileSelect = (event) => {
  const files = Array.from(event.target.files);
  processFiles(files);
};

const handleDrop = (event) => {
  const files = Array.from(event.dataTransfer.files);
  processFiles(files);
};

const processFiles = (files) => {
  files.forEach(file => {
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        form.value.images.push(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  });
};

const removeImage = (index) => {
  form.value.images.splice(index, 1);
};

const submitForm = async () => {
  if (!form.value.agreed) {
    alert('Необходимо согласие с правилами');
    return;
  }

  isSubmitting.value = true;

  try {
    await $fetch('/api/sell', {
      method: 'POST',
      body: form.value
    });

    alert('Объявление успешно отправлено на модерацию!');
    
    // Сброс формы
    form.value = {
      type: 'coin',
      name: '',
      year: '',
      period: '',
      condition: 'good',
      price: null,
      images: [],
      description: '',
      seller: '',
      phone: '',
      email: '',
      agreed: false
    };
  } catch (e) {
    alert('Ошибка при отправке: ' + (e.data?.message || e.message));
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<style scoped>
.sell-page {
  padding: 40px 0;
  min-height: calc(100vh - 200px);
}

.sell-header {
  margin-bottom: 40px;
  text-align: center;
}

.page-title {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 12px;
}

.page-subtitle {
  font-size: 1.125rem;
  color: var(--color-text-secondary);
}

.sell-content {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 40px;
}

.sell-form {
  background: var(--color-bg-secondary);
  padding: 32px;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
}

.form-section {
  margin-bottom: 32px;
  padding-bottom: 32px;
  border-bottom: 1px solid var(--color-border-light);
}

.form-section:last-of-type {
  border-bottom: none;
  margin-bottom: 24px;
}

.section-title-small {
  font-size: 1.125rem;
  font-weight: 600;
  margin-bottom: 20px;
}

.type-selector {
  display: flex;
  gap: 16px;
}

.type-option {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 24px;
  background: var(--color-bg-primary);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  transition: all 0.2s ease;
}

.type-option:hover {
  border-color: var(--color-accent-secondary);
}

.type-option.active {
  border-color: var(--color-accent-primary);
  background: var(--color-bg-accent);
}

.type-icon {
  font-size: 2.5rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.form-group {
  margin-bottom: 20px;
}

.form-label {
  display: block;
  font-weight: 500;
  margin-bottom: 8px;
  color: var(--color-text-primary);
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
  min-height: 120px;
}

.form-hint {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  margin-top: 8px;
}

.price-input-group {
  position: relative;
  display: inline-block;
  width: 100%;
}

.price-input {
  padding-right: 50px;
}

.currency {
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-text-muted);
  font-weight: 500;
}

.condition-selector {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.condition-option {
  padding: 10px 20px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-bg-primary);
  font-weight: 500;
  transition: all 0.2s ease;
}

.condition-option:hover {
  border-color: var(--color-accent-secondary);
}

.condition-option.active {
  border-color: var(--color-accent-primary);
  background: var(--color-accent-primary);
  color: white;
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

.upload-placeholder {
  color: var(--color-text-secondary);
}

.upload-placeholder button {
  color: var(--color-accent-primary);
  text-decoration: underline;
  background: none;
  border: none;
  font-family: inherit;
  cursor: pointer;
}

.upload-icon {
  font-size: 3rem;
  display: block;
  margin-bottom: 16px;
}

.upload-hint {
  display: block;
  font-size: 0.875rem;
  color: var(--color-text-muted);
  margin-top: 8px;
}

.uploaded-images {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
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
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  line-height: 1;
}

.checkbox-label {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  cursor: pointer;
  font-size: 0.95rem;
  color: var(--color-text-secondary);
}

.checkbox-label input {
  width: 18px;
  height: 18px;
  margin-top: 2px;
  accent-color: var(--color-accent-primary);
}

.checkbox-label a {
  color: var(--color-accent-primary);
}

.btn-submit {
  width: 100%;
  padding: 16px;
  font-size: 1.1rem;
}

.btn-submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Info panel */
.info-panel {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.info-card {
  background: var(--color-bg-secondary);
  padding: 24px;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
}

.info-card h4 {
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 16px;
}

.info-steps,
.info-tips {
  padding-left: 20px;
  color: var(--color-text-secondary);
  font-size: 0.95rem;
  line-height: 1.8;
}

.info-tips {
  list-style: disc;
}

.info-steps {
  list-style: decimal;
}

.info-card.support {
  background: linear-gradient(135deg, var(--color-bg-accent) 0%, var(--color-accent-secondary) 100%);
}

.support p {
  color: var(--color-text-secondary);
  margin-bottom: 12px;
}

.support-phone {
  display: inline-block;
  font-weight: 600;
  color: var(--color-accent-primary);
}

@media (max-width: 1024px) {
  .sell-content {
    grid-template-columns: 1fr;
  }

  .info-panel {
    flex-direction: row;
    flex-wrap: wrap;
  }

  .info-card {
    flex: 1;
    min-width: 250px;
  }
}

@media (max-width: 768px) {
  .sell-page {
    padding: 24px 0;
  }

  .page-title {
    font-size: 1.5rem;
  }

  .page-subtitle {
    font-size: 0.95rem;
  }

  .sell-form {
    padding: 20px 16px;
  }

  .form-row {
    grid-template-columns: 1fr;
  }

  .type-selector {
    flex-direction: column;
  }

  .condition-selector {
    flex-wrap: wrap;
  }

  .condition-option {
    flex: 1 1 calc(50% - 5px);
    min-width: 120px;
  }

  .info-panel {
    flex-direction: column;
  }

  .info-card {
    min-width: 100%;
  }
}

@media (max-width: 480px) {
  .page-title {
    font-size: 1.25rem;
  }

  .sell-header {
    margin-bottom: 24px;
  }

  .sell-form {
    padding: 16px 12px;
  }

  .form-section {
    padding-bottom: 20px;
    margin-bottom: 20px;
  }

  .section-title-small {
    font-size: 1rem;
  }

  .condition-option {
    flex: 1 1 100%;
  }

  .upload-area {
    padding: 20px 12px;
  }

  .btn-submit {
    padding: 14px;
    font-size: 1rem;
  }
}
</style>
