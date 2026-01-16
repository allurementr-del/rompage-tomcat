<%@ page language="java" contentType="text/html; charset=UTF-8"
		 pageEncoding="UTF-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core"%>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt"%>
<!DOCTYPE html>
<html lang="ko">
<head>
	<meta http-equiv="X-UA-Compatible" content="IE=Edge">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<title><sitemesh:write property="title"/> : ROMPAGE</title>
	<meta name="description" content="description">
	<meta property="og:title" content="og tile">
	<meta property="og:description" content="og descripton">
	<meta property="og:image" content="">
	<link rel="shortcut icon" href="/resources/assets/images/common/rompage-favicon.ico" type="image/x-icon" />
	<link href="/resources/css/common.min.css" rel="stylesheet" type="text/css" />
	<sitemesh:write property="head"/>
</head>
<body>
<div class="wrap">
	<c:import url="/jsp/components/common/welcomeBanner.jsp" />
	<c:import url="/jsp/components/common/header.jsp" />

	<main id="content">
		<sitemesh:write property="body"/>
	</main>

	<c:import url="/jsp/components/common/footer.jsp" />
</div>
<script type="text/javascript" src="/resources/js/common.min.js"></script>
</body>
</html>