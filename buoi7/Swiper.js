const track = document.querySelector('.carousel-track');
const nextButton = document.querySelector('.next-button');
const prevButton = document.querySelector('.prev-button');
const slideWidth = document.querySelector('.product-slide').clientWidth; // Chiều rộng 1 slide

let currentIndex = 0;
const totalSlides = track.children.length;
const slidesVisible = 3; 

nextButton.addEventListener('click', () => {
    // Chỉ dịch chuyển nếu chưa đến slide cuối
    if (currentIndex < totalSlides - slidesVisible) {
        currentIndex++;
        // Dịch chuyển thanh trượt (track) sang trái bằng CSS transform
        track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
    }
});

prevButton.addEventListener('click', () => {
    // Chỉ dịch chuyển nếu không phải slide đầu tiên
    if (currentIndex > 0) {
        currentIndex--;
        track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
    }
});