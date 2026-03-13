$(function () {
    // 배너 Swiper
    var swiper = new Swiper(".mySwiper", {
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        on: {
            init: function () {
                showConts(this.activeIndex);
            },
            slideChange: function () {
                showConts(this.activeIndex);
            },
        },
    });

    function showConts(index) {
        if (index === 0) {
            $(".header1").css("display", "flex");
            $(".header2").css("display", "none");
            $(".conts1").addClass("is-visible");
            $(".conts2").removeClass("is-visible");
        } else {
            $(".header1").css("display", "none");
            $(".header2").css("display", "flex");
            $(".conts1").removeClass("is-visible");
            $(".conts2").addClass("is-visible");
        }
    }

    function setTabs(menu, wraps) {
        var $menu = $(menu);
        var $wraps = $(wraps);
        var $tabItems = $menu.find("li:has(a)");

        $menu.find("li").on("click", function (e) {
            e.preventDefault();
            var $clickedLi = $(this);
            var idx = $tabItems.index($clickedLi);
            if (idx === -1) return;

            $wraps.hide().eq(idx).show();
            $menu.find("li").removeClass("is-active");
            $clickedLi.addClass("is-active");
        });

        $wraps.hide().first().show();
        $menu.find("li").removeClass("is-active");
        $tabItems.first().addClass("is-active");
    }

    setTabs(".menu-list1", ".conts1-tab1-wrap, .conts1-tab2-wrap, .conts1-tab3-wrap");
    setTabs(".menu-list2", ".conts2-tab1-wrap, .conts2-tab2-wrap");
});
