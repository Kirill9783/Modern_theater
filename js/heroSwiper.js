export function addHeroSwiper() {
    let swiper = new Swiper(".hero__swiper", {
        cssMode: true,
        loop: true,
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        pagination: {
            el: ".hero__swiper-pagination",
        },
        mousewheel: true,
        keyboard: true,
    });
}