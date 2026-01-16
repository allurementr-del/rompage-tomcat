<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<section class="section">
    <div class="component resume-license mt-150">
        <div class="resume-license__wrap">
            <div class="resume-license__left">
                <div class="resume-license__flow">
                    <span class="resume-license__icon"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M12 6.76l1.379 4.246h4.465l-3.612 2.625 1.379 4.246-3.611-2.625-3.612 2.625 1.379-4.246-3.612-2.625h4.465l1.38-4.246zm0-6.472l-2.833 8.718h-9.167l7.416 5.389-2.833 8.718 7.417-5.388 7.416 5.388-2.833-8.718 7.417-5.389h-9.167l-2.833-8.718z"></path></svg></span><span class="resume-license__name">Education</span><span class="resume-license__icon"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M12 6.76l1.379 4.246h4.465l-3.612 2.625 1.379 4.246-3.611-2.625-3.612 2.625 1.379-4.246-3.612-2.625h4.465l1.38-4.246zm0-6.472l-2.833 8.718h-9.167l7.416 5.389-2.833 8.718 7.417-5.388 7.416 5.388-2.833-8.718 7.417-5.389h-9.167l-2.833-8.718z"></path></svg></span><span class="resume-license__name">Education</span><span class="resume-license__icon"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M12 6.76l1.379 4.246h4.465l-3.612 2.625 1.379 4.246-3.611-2.625-3.612 2.625 1.379-4.246-3.612-2.625h4.465l1.38-4.246zm0-6.472l-2.833 8.718h-9.167l7.416 5.389-2.833 8.718 7.417-5.388 7.416 5.388-2.833-8.718 7.417-5.389h-9.167l-2.833-8.718z"></path></svg></span><span class="resume-license__name">Education</span><span class="resume-license__icon"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M12 6.76l1.379 4.246h4.465l-3.612 2.625 1.379 4.246-3.611-2.625-3.612 2.625 1.379-4.246-3.612-2.625h4.465l1.38-4.246zm0-6.472l-2.833 8.718h-9.167l7.416 5.389-2.833 8.718 7.417-5.388 7.416 5.388-2.833-8.718 7.417-5.389h-9.167l-2.833-8.718z"></path></svg></span><span class="resume-license__name">Education</span><span class="resume-license__icon"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M12 6.76l1.379 4.246h4.465l-3.612 2.625 1.379 4.246-3.611-2.625-3.612 2.625 1.379-4.246-3.612-2.625h4.465l1.38-4.246zm0-6.472l-2.833 8.718h-9.167l7.416 5.389-2.833 8.718 7.417-5.388 7.416 5.388-2.833-8.718 7.417-5.389h-9.167l-2.833-8.718z"></path></svg></span><span class="resume-license__name">Education</span>
                </div>
                <div class="resume-license__education">
                    <h3 class="resume-license__left-title">기초를 탄탄하게 다졌어요!</h3>
                    <ul class="resume-license__education-list">
                        <c:forEach var="education" items="${resumeData.resumeEducation}">
                            <li class="resume-license__education-item">
                                <div class="resume-license__dot"></div>
                                <div>
                                    <div class="resume-license__education-wrap">
                                        <h4 class="resume-license__education-title">${education.educationTitle}</h4>
                                        <span class="resume-license__education-order">${education.orgName}</span>
                                    </div>
                                    <time>${education.startDate} ~ ${education.endDate}</time>
                                    <p>${education.educationDescription}</p>
                                </div>
                            </li>
                        </c:forEach>
                    </ul>
                </div>
            </div>
            <div class="resume-license__right">
                <div class="resume-license__box">
                    <h3 class="resume-license__right-title">
                        자격증
                    </h3>
                    <div class="resume-license__desc">
                        제가 보유한 자격증입니다.
                    </div>
                    <div class="resume-license__carousel">
                        <section class="splide resume-license__carousel-wrap" aria-label="Splide Basic HTML Example">
                            <div class="splide__track resume-license__carousel-track">
                                <ul class="splide__list resume-license__carousel-list">
                                    <c:forEach var="license" items="${resumeData.resumeLicense}">
                                        <li class="splide__slide resume-license__carousel-item">
                                            <img class="resume-license__carousel-image" src="${license.licenseImage}" alt="${license.licenseName}">
                                            <div class="resume-license__carousel-desc">
                                                <h4 class="resume-license__org">${license.licenseName}</h4>
                                                <span class="resume-license__tag">${license.isPassedStatus}</span>
                                                <time class="resume-license__day">${license.getDate}</time>
                                                <div>${license.orgName}</div>
                                            </div>
                                        </li>
                                    </c:forEach>
                                </ul>
                            </div>
                            <div class="splide__arrows resume-license__arrows">
                                <button class="splide__arrow splide__arrow--prev resume-license__arrows--prev">
                                    <span class="sr-only">이전 슬라이스로 이동</span>
                                </button>
                                <button class="splide__arrow splide__arrow--next resume-license__arrows--next">
                                    <span class="sr-only">다음 슬라이스로 이동</span>
                                </button>
                                <button class="splide__toggle resume-license__toggle" type="button">
                                    <span class="splide__toggle__play">Play</span>
                                    <span class="splide__toggle__pause">Pause</span>
                                </button>
                            </div>

                        </section>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>
