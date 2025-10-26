export function addRepertoireSwiper() {
    let swiper = new Swiper(".repertoire__swiper", {
        slidesPerView: 3,
        loop: true,
        grid: {
            rows: 2,
            fill: "row",
        },
        spaceBetween: 20,
        // pagination: {
        //     el: ".repertoire__swiper-pagination",
        //     clickable: true,
        // },
        navigation: {
            nextEl: ".repertoire__next",
            prevEl: ".repertoire__prev",
        }
    });
}