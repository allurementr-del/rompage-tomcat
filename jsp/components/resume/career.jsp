<%@ page contentType="text/html;charset=UTF-8" language="java" %>

<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>

<section class="section">
    <div class="resume-career mt-100">
        <div class="resume-career__wrap">
            <h2 class="resume-career__title">저와 인연이 되었던 회사입니다 :)</h2>

            <ul class="resume-career__list">
                <c:forEach var="career" items="${resumeData.resumeCareer}">
                    <li class="resume-career__item">
                        <img class="resume-career__image lazy-image" data-src="${career.companyImage}" alt="${career.companyName} 로고">
                        <div class="resume-career__desc">
                            <h3 class="resume-career__company">${career.companyName}</h3>
                            <tiem class="resume-career__date">
                                ${career.startDateFormatted} ~ ${career.endDateFormatted}
                                <span class="resume-career__tag">${career.monthsBetween}</span>
                            </tiem>
                            <div class="resume-career__role">${career.roleDescription}</div>
                            <div class="resume-career__position">${career.position}</div>
                        </div>
                    </li>
                </c:forEach>

            </ul>
        </div>
    </div>
</section>