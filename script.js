// Глобальные переменные
let appData = {};

// Загрузка данных из JSON
async function loadData() {
    try {
        const response = await fetch('data.json');
        appData = await response.json();
        initializeApp();
    } catch (error) {
        console.error('Ошибка загрузки данных:', error);
        showAlert('Ошибка загрузки данных. Пожалуйста, обновите страницу.', 'danger');
    }
}

// Инициализация приложения
function initializeApp() {
    renderFeatures();
    renderServices();
    renderMasters();
    renderGallery();
    renderReviews();
    populateBookingForm();
    updateFooterInfo();
}

// Рендеринг преимуществ
function renderFeatures() {
    const container = document.getElementById('features-container');
    if (!container) return;

    container.innerHTML = appData.features.map(feature => `
        <div class="col-md-4">
            <div class="feature-card text-center">
                <div class="feature-icon">
                    <i class="fas fa-${feature.icon}"></i>
                </div>
                <h4>${feature.title}</h4>
                <p>${feature.description}</p>
            </div>
        </div>
    `).join('');
}

// Рендеринг услуг
function renderServices() {
    const container = document.getElementById('services-container');
    if (!container) return;

    container.innerHTML = appData.services.map(service => `
        <div class="col-lg-4 col-md-6">
            <div class="card service-card text-center p-4">
                <div class="service-icon">
                    <i class="fas fa-${service.icon}"></i>
                </div>
                <h5 class="card-title">${service.title}</h5>
                <p class="card-text text-muted">${service.description}</p>
                <div class="service-price mb-3">
                    <span class="h4 text-primary">${service.price.toLocaleString()} ₽</span>
                    <small class="text-muted">/ ${service.duration} мин</small>
                </div>
                <a href="#booking" class="btn btn-outline-primary" onclick="preselectService(${service.id})">Записаться</a>
            </div>
        </div>
    `).join('');
}

// Рендеринг мастеров
function renderMasters() {
    const container = document.getElementById('masters-container');
    if (!container) return;

    container.innerHTML = appData.masters.map(master => `
        <div class="col-lg-4 col-md-6">
            <div class="card master-card text-center p-4">
                <div class="master-photo">
                    <i class="fas fa-user"></i>
                </div>
                <h5 class="card-title">${master.name}</h5>
                <p class="card-text text-muted">${master.specialization}</p>
                <p class="card-text"><small class="text-muted">Опыт: ${master.experience} лет</small></p>
                <p class="card-text">${master.description}</p>
                <div class="mt-3">
                    ${master.skills.map(skill => `<span class="badge bg-primary me-1">${skill}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');
}

// Рендеринг галереи
function renderGallery() {
    const container = document.getElementById('gallery-container');
    if (!container) return;

    container.innerHTML = appData.gallery.map(item => `
        <div class="col-lg-3 col-md-6">
            <div class="gallery-item">
                <div class="bg-${item.color} rounded" style="height: 200px; display: flex; align-items: center; justify-content: center;">
                    <i class="fas fa-camera text-white fa-3x"></i>
                </div>
                <div class="gallery-overlay">
                    <i class="fas fa-search-plus text-white fa-2x"></i>
                </div>
            </div>
        </div>
    `).join('');
}

// Рендеринг отзывов
function renderReviews() {
    const container = document.getElementById('reviews-container');
    if (!container) return;

    container.innerHTML = appData.reviews.map(review => `
        <div class="col-lg-4 col-md-6">
            <div class="testimonial-card text-center">
                <div class="testimonial-avatar">
                    <i class="fas fa-user"></i>
                </div>
                <h5>${review.clientName}</h5>
                <div class="text-warning mb-3">
                    ${'<i class="fas fa-star"></i>'.repeat(review.rating)}
                </div>
                <p class="text-muted">"${review.text}"</p>
                <small class="text-muted">${new Date(review.date).toLocaleDateString('ru-RU')}</small>
            </div>
        </div>
    `).join('');
}

// Заполнение формы бронирования
function populateBookingForm() {
    const serviceSelect = document.getElementById('serviceType');
    const masterSelect = document.getElementById('master');

    if (serviceSelect) {
        serviceSelect.innerHTML = '<option value="">Выберите услугу</option>' +
            appData.services.map(service => 
                `<option value="${service.id}">${service.title} - ${service.price.toLocaleString()} ₽</option>`
            ).join('');
    }

    if (masterSelect) {
        masterSelect.innerHTML = '<option value="">Выберите мастера</option>' +
            appData.masters.map(master => 
                `<option value="${master.id}">${master.name} - ${master.specialization}</option>`
            ).join('');
    }
}

// Обновление информации в футере
function updateFooterInfo() {
    // Можно добавить динамическое обновление информации в футере если нужно
    console.log('Footer info updated with JSON data');
}

// Предварительный выбор услуги
function preselectService(serviceId) {
    const serviceSelect = document.getElementById('serviceType');
    if (serviceSelect) {
        serviceSelect.value = serviceId;
    }
}

// Плавная прокрутка для навигации
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Обработка формы записи с улучшенной функциональностью
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Получаем данные формы
    const formData = {
        name: document.getElementById('clientName').value,
        phone: document.getElementById('clientPhone').value,
        email: document.getElementById('clientEmail').value,
        service: document.getElementById('serviceType').value,
        master: document.getElementById('master').value,
        date: document.getElementById('appointmentDate').value,
        time: document.getElementById('appointmentTime').value,
        notes: document.getElementById('notes').value
    };
    
    // Валидация
    if (!formData.name || !formData.phone || !formData.service || !formData.master || !formData.date || !formData.time) {
        showAlert('Пожалуйста, заполните все обязательные поля', 'warning');
        return;
    }
    
    // Получаем информацию об услуге и мастере
    const selectedService = appData.services.find(s => s.id == formData.service);
    const selectedMaster = appData.masters.find(m => m.id == formData.master);
    
    if (!selectedService || !selectedMaster) {
        showAlert('Ошибка при обработке данных. Пожалуйста, попробуйте еще раз.', 'danger');
        return;
    }
    
    // Показываем индикатор загрузки
    const submitBtn = document.getElementById('submitBtn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span class="loading-spinner me-2"></span>Отправка...';
    submitBtn.disabled = true;
    
    // Имитация отправки на сервер
    setTimeout(() => {
        // Показываем сообщение об успехе
        showAlert('Спасибо за вашу заявку! Мы свяжемся с вами в ближайшее время для подтверждения записи.', 'success');
        
        // Сбрасываем форму
        document.getElementById('bookingForm').reset();
        
        // Восстанавливаем кнопку
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Сохраняем в localStorage (имитация базы данных)
        saveBookingToLocalStorage({
            ...formData,
            serviceName: selectedService.title,
            masterName: selectedMaster.name,
            price: selectedService.price
        });
    }, 2000);
});

// Функция для показа уведомлений
function showAlert(message, type = 'info') {
    const alertTypes = {
        'success': 'alert-success',
        'warning': 'alert-warning',
        'danger': 'alert-danger',
        'info': 'alert-info'
    };
    
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert ${alertTypes[type]} alert-custom alert-dismissible fade show`;
    alertDiv.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'warning' ? 'fa-exclamation-triangle' : type === 'danger' ? 'fa-times-circle' : 'fa-info-circle'} me-2"></i>
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(alertDiv);
    
    // Автоматически скрываем уведомление через 5 секунд
    setTimeout(() => {
        if (alertDiv.parentNode) {
            alertDiv.remove();
        }
    }, 5000);
}

// Сохранение данных в localStorage
function saveBookingToLocalStorage(bookingData) {
    let bookings = JSON.parse(localStorage.getItem('queenBeautyBookings')) || [];
    bookingData.id = Date.now();
    bookingData.createdAt = new Date().toISOString();
    bookings.push(bookingData);
    localStorage.setItem('queenBeautyBookings', JSON.stringify(bookings));
    
    // Обновляем счетчик клиентов
    updateClientCounter();
}

// Анимация счетчиков
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current);
                setTimeout(updateCounter, 20);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    });
}

// Обновление счетчика клиентов
function updateClientCounter() {
    const bookings = JSON.parse(localStorage.getItem('queenBeautyBookings')) || [];
    const clientCounter = document.querySelector('.counter[data-target="5000"]');
    if (clientCounter && appData.stats) {
        const newTotal = appData.stats.clients + bookings.length;
        clientCounter.setAttribute('data-target', newTotal);
        clientCounter.textContent = newTotal;
    }
}

// Анимация появления элементов при скролле
function animateOnScroll() {
    const elements = document.querySelectorAll('.feature-card, .service-card, .master-card, .testimonial-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    elements.forEach(element => {
        observer.observe(element);
    });
}

// Изменение навбара при прокрутке
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.classList.add('shadow');
    } else {
        navbar.classList.remove('shadow');
    }
});

// Обработчик для галереи
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function() {
        showAlert('Для просмотра полной галереи работ посетите наш салон или социальные сети!', 'info');
    });
});

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Загружаем данные
    loadData();
    
    // Запускаем анимацию счетчиков после загрузки данных
    setTimeout(() => {
        if (appData.stats) {
            document.querySelector('.counter[data-target="5000"]').setAttribute('data-target', appData.stats.clients);
            document.querySelector('.counter[data-target="3"]').setAttribute('data-target', appData.stats.experience);
            document.querySelector('.counter[data-target="100"]').setAttribute('data-target', appData.stats.designs);
            document.querySelector('.counter[data-target="15"]').setAttribute('data-target', appData.stats.mastersCount);
        }
        animateCounters();
    }, 1000);
    
    // Запускаем анимацию появления элементов
    animateOnScroll();
    
    // Устанавливаем минимальную дату для записи (сегодня)
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('appointmentDate').min = today;
    
    // Восстанавливаем счетчик клиентов
    updateClientCounter();
    
    // Добавляем обработчики для социальных иконок
    document.querySelectorAll('.social-icons a').forEach(icon => {
        icon.addEventListener('click', function(e) {
            e.preventDefault();
            const platforms = {
                'instagram': 'Instagram',
                'vk': 'VKontakte',
                'telegram': 'Telegram',
                'whatsapp': 'WhatsApp'
            };
            const platform = Object.keys(platforms).find(key => 
                this.querySelector(`.fa-${key}`)
            );
            showAlert(`Переход на нашу страницу в ${platforms[platform]}`, 'info');
        });
    });
});

// Дополнительная функциональность: валидация телефона
document.getElementById('clientPhone').addEventListener('input', function(e) {
    this.value = this.value.replace(/[^\d+]/g, '');
});

// Дополнительная функциональность: подсветка обязательных полей
const requiredFields = document.querySelectorAll('input[required], select[required]');
requiredFields.forEach(field => {
    field.addEventListener('blur', function() {
        if (!this.value) {
            this.classList.add('is-invalid');
        } else {
            this.classList.remove('is-invalid');
        }
    });
});

// Дополнительная функция: проверка email
document.getElementById('clientEmail').addEventListener('blur', function() {
    const email = this.value;
    if (email && !isValidEmail(email)) {
        this.classList.add('is-invalid');
        showAlert('Пожалуйста, введите корректный email адрес', 'warning');
    } else {
        this.classList.remove('is-invalid');
    }
});

// Валидация email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}