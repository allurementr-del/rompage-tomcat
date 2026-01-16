<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<!DOCTYPE html>
<html lang="ko">

<head>
	<title>ROMPAGE : 메인</title>
	<link rel="preload" href="/resources/assets/images/home/intro-banner.jpg" as="image" fetchpriority="high" media="(min-width: 769px)" />
	<link rel="preload" href="/resources/assets/images/home/intro-banner_m.jpg" as="image" fetchpriority="high" media="(max-width: 768px)" />
	<link href="/resources/css/main.min.css" rel="stylesheet" type="text/css" />
</head>

<body>
	<c:import url="/jsp/components/home/introBanner.jsp" />
	<c:import url="/jsp/components/home/rollingLine.jsp"></c:import>
	<c:import url="/jsp/components/home/fullstackBanner.jsp" />
	<c:import url="/jsp/components/home/menuSection.jsp" />
	<c:import url="/jsp/components/home/aboutSection.jsp" />
	<c:import url="/jsp/components/home/messageSection.jsp" />
	<c:import url="/jsp/components/home/historySection.jsp" />
	<c:import url="/jsp/components/home/pageSection.jsp" />

	<script type="text/javascript" src="/resources/js/home.min.js"></script>
</body>

</html>