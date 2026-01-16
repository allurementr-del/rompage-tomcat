<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>
<!DOCTYPE html>
<html>

<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>이력서</title>
  <link href="/resources/css/resume.min.css" rel="stylesheet" type="text/css" />
  <link rel="preload" href="/resources/assets/images/resume/header.jpg" as="image" fetchpriority="high" media="(min-width: 769px)" />
  <link rel="preload" href="/resources/assets/images/resume/header_m.jpg" as="image" fetchpriority="high" media="(max-width: 768px)" />
</head>

<body>
  <c:import url="/jsp/components/resume/header.jsp"/>
  <c:import url="/jsp/components/resume/intro.jsp" />
  <jsp:include page="/jsp/components/resume/profile.jsp" />
  <jsp:include page="/jsp/components/resume/career.jsp"/>
  <jsp:include page="/jsp/components/resume/project.jsp"/>
  <jsp:include page="/jsp/components/resume/license.jsp" />
  <jsp:include page="/jsp/components/resume/stack.jsp" />
  <jsp:include page="/jsp/components/resume/school.jsp"/>

  <script src="/resources/js/resume.min.js" type="text/javascript"></script>
</body>

</html>