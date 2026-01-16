<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<section class="section">
  <div class="resume-school mt-150">
    <div class="resume-school__wrap">
      <div class="resume-school__title-heading">
        <h2 class="resume-school__title">성실하게 교육받았습니다</h2>
      </div>
      <ul class="resume-school__list init-observe">
        <c:forEach var="school" items="${resumeData.resumeSchool}">
          <li class="resume-school__item">
            <div class="resume-school__item-image">
              <img class="portfolio-list-content__item-image lazy-image" data-src="${school.schoolImage}" alt="" width="32" height="32" />
            </div>
            <div class="resume-school__item-text">
              <h3 class="resume-school__name">${school.schoolName}</h3>
              <time class="resume-school__date">${school.startDateFormatted} ~ ${school.endDateFormatted}</time>
            </div>
          </li>
        </c:forEach>

      </ul>
    </div>
  </div>
</section>