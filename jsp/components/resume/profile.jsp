<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fn" uri="http://java.sun.com/jsp/jstl/functions" %>

<c:set var="profile" value="${resumeData.resumeProfile}" />
<c:set var="phone" value="${profile.phone}" />

<section class="section">
    <div class="resume-profile">
        <div class="resume-profile__wrap">
            <div class="resume-profile__box">
                <div class="resume-profile__left">
                    <img class="resume-profile__face lazy-image" data-src="${profile.resumeImage}" alt="조새롬 얼굴 이미지" />
                    <div class="resume-profile__check">
                        <img class="resume-profile__check-svg lazy-image" data-src="/resources/assets/images/icon/check.svg">
                    </div>
                </div>
                <div class="resume-profile__right">
                    <div class="resume-profile__star">
                        <div class="resume-profile__star-wrap">
                            <span class="resume-profile__star-item"></span>
                            <span class="resume-profile__star-item"></span>
                            <span class="resume-profile__star-item"></span>
                            <span class="resume-profile__star-item"></span>
                            <span class="resume-profile__star-item"></span>
                        </div>
                    </div>
                    <div class="resume-profile__tag">${profile.birth}</div>
                    <div class="resume-profile__text">${profile.engName}</div>
                </div>
            </div>
            <div class="resume-profile__desc">
                <address class="resume-profile__phone"><a href="tel:${profile.phone}" aria-label="전화걸기">
                    ${profile.phoneFormatted}
                </a></address>
                <address class="resume-profile__mail"><a href="mailto:${profile.email}" aria-label="메일보내기">${profile.email}</a></address>
            </div>
            <a href="${profile.resumeFile}" class="resume-profile__download">이력서 다운로드</a>
        </div>
    </div>
</section>
