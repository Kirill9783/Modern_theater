export function addAfficheSwiper() {
    let swiper = new Swiper(".plakat__swiper", {
        spaceBetween: 30,
        centeredSlides: true,
        autoplay: {
            delay: 2500,
            disableOnInteraction: false,
        },
        pagination: {
            el: ".plakat__swiper-pagination",
            clickable: true,
        },
    });
}