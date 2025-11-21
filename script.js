// 1. 设置你们在一起的开始时间 (格式：YYYY-MM-DD)
const startDate = new Date("2022-05-20");

function updateTimer() {
    const now = new Date();
    const diff = now - startDate;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    document.getElementById("days").innerText = days;
}
updateTimer();

// 2. 滚动显现动画 (Intersection Observer API)
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
});

const hiddenElements = document.querySelectorAll('.container');
hiddenElements.forEach((el) => observer.observe(el));