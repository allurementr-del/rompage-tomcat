<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<section class="section full">
    <div class="resume-stack mt-150">
        <div class="resume-stack__wrap">
            <h2 class="resume-stack__title">잘하고 할 줄 알고 해본 것들 : </h2>
            <ul class="resume-stack__list">
                <c:forEach var="stack" items="${resumeData.resumeStack}">
                    <li class="resume-stack__item">
                        <img class="resume-stack__image lazy-image" data-src="${stack.stackImage}" alt="${stack.stackName} 로고" width="80" height="80">
                        <h3 class="resume-stack__name">${stack.stackName}</h3>
                        <div class="resume-stack__star">
                            <c:forEach begin="1" end="5" var="i">
                                <c:choose>
                                    <c:when test="${i <= stack.proficiency}">
                                        <span class="resume-stack__star-on"></span>
                                    </c:when>
                                    <c:otherwise>
                                        <span class="resume-stack__star-off"></span>
                                    </c:otherwise>
                                </c:choose>
                            </c:forEach>
                        </div>
                    </li>
                </c:forEach>

            </ul>
        </div>
    </div>
</section>