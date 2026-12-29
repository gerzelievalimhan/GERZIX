// Автоматический выбор товара при переходе из каталога.
const product = new URLSearchParams(location.search).get('product');
const select = document.getElementById('product');
if (product && Array.from(select.options).some(option => option.value === product)) {
    select.value = product;
}

// GitHub Pages — статический хостинг. Демонстрируем заполнение формы без отправки данных.
const form = document.getElementById('form');
document.getElementById("submit").disabled = false;
form.addEventListener('submit', function (event) {
    event.preventDefault();
    document.getElementById('status').textContent =
        'Форма успешно заполнена! Это учебная заявка, данные не отправлены.';
    form.reset();
});
