// Ждем полной загрузки страницы
document.addEventListener('DOMContentLoaded', function() {
    
    const modal = document.getElementById("buyModal");
    const closeModal = document.querySelector(".close-modal");
    const modalTitle = document.getElementById("modalTitle");

    // Выносим функцию в глобальную видимость, чтобы onclick её видел
    window.openModal = function(gameName) {
        console.log("Открываю модалку для: " + gameName); // Это для проверки в консоли (F12)
        if (modal) {
            modalTitle.innerText = gameName;
            modal.style.display = "block";
            document.body.style.overflow = "hidden";
        } else {
            console.error("Ошибка: Элемент buyModal не найден!");
        }
    };

    // Закрытие на крестик
    if (closeModal) {
        closeModal.onclick = function() {
            modal.style.display = "none";
            document.body.style.overflow = "auto";
        };
    }

    // Закрытие при клике по фону
    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = "none";
            document.body.style.overflow = "auto";
        }
    };
});
function revealCards() {
    var cards = document.querySelectorAll(".product-card");
    for (var i = 0; i < cards.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = cards[i].getBoundingClientRect().top;
        var elementVisible = 100; // Расстояние в пикселях, когда пора показывать

        if (elementTop < windowHeight - elementVisible) {
            cards[i].classList.add("show");
        }
    }
}

// Запускаем при скролле
window.addEventListener("scroll", revealCards);

// Запускаем один раз при загрузке (чтобы карточки появились, если они уже видны)
document.addEventListener("DOMContentLoaded", revealCards);