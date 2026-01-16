<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<section class="section full">
  <div class="resume-project mt-150">
    <div class="resume-project__wrap">
      <div class="resume-project__left">
        <img class="resume-project__background lazy-image" data-src="/resources/assets/images/common/bg-purple.jpg">
        <div class="resume-project__sticky">
          <h2>프로젝트</h2>
          <p>자세히 보기를 클릭하면 프로젝트 설명으로 이동합니다.</p>
        </div>
      </div>
      <div class="resume-project__right">
        <ul class="resume-project__list">
          <c:forEach var="project" items="${resumeData.resumeProject}">
            <li class="resume-project__item">
              <div class="resume-project__text">
                <div class="resume-project__title-wrap">
                  <h3 class="resume-project__title">${project.portfolioTitle}</h3>
                  <span class="resume-project__order">${project.orderOrg}</span>
                </div>
                <time class="resume-project__date">${project.startDateFormatted} ~ ${project.endDateFormatted}</time>
                <div class="resume-project__position">${project.myRole}</div>
              </div>
              <div class="resume-project__button">
                <a class="resume-project__link" href="/portfolio/detail/${project.portfolioId}" target="_blank">자세히보기</a>
              </div>
            </li>
          </c:forEach>

        </ul>
      </div>
    </div>
  </div>
</section>
