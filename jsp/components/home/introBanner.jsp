<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>

<section class="section full">
    <div class="component home_intro-banner">
        <div class="home_intro-banner__wrap">
            <div class="home_intro-banner__floor">
                <picture>
                    <source media="(max-width: 768px)" srcset="/resources/assets/images/home/intro-banner_m.jpg" class="home_intro-banner__floor-image">
                    <source media="(min-width: 769px)" srcset="/resources/assets/images/home/intro-banner.jpg" class="home_intro-banner__floor-image">
                    <img class="home_intro-banner__floor-image" src="/resources/assets/images/home/intro-banner_m.jpg" alt="">
                </picture>
                <video autoplay muted loop playsinline preload="auto" class="home_intro-banner__floor-media">
                    <source src="/resources/assets/media/IntroBanner_PC_1920x1080.mp4" type="video/mp4" media="(min-width: 769px)">
                    <source src="/resources/assets/media/IntroBanner_Mobile_720x1280.mp4" type="video/mp4" media="(max-width: 768px)">
                </video>
            </div>
            <div class="home_intro-banner__floating">
                <div class="home_intro-banner__title">
                    안녕하세요
                    <img class="home_intro-banner__title-smile" src="/resources/assets/images/icon/smile.svg" alt="">
                    <br>
                    <div class="home_intro-banner__rolling">
                        저는
                        <div class="home_intro-banner__rolling-box">
                            <span class="home_intro-banner__rolling-txt">웹개발자</span>
                            <span class="home_intro-banner__rolling-txt">퍼블리셔</span>
                            <span class="home_intro-banner__rolling-txt">아티스트</span>
                            <span class="home_intro-banner__rolling-txt" aria-hidden="true">웹개발자</span>
                        </div>
                        조새롬입니다.
                    </div>
                </div>
                <p class="home_intro-banner__desc">
                    오늘보다 내일 더 나은 내가 되기 위해<br>
                    오늘도 열심히 개발 중입니다.
                </p>
            </div>
        </div>
    </div>
</section>