<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core"%>
<!DOCTYPE html>
<html lang="ko">
<head>
    <meta http-equiv="X-UA-Compatible" content="IE=Edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>404 : ROMPAGE</title>
    <meta name="description" content="description">
    <meta property="og:title" content="og tile">
    <meta property="og:description" content="og descripton">
    <meta property="og:image" content="">
    <link rel="shortcut icon" href="/resources/assets/images/common/rompage-favicon.ico" type="image/x-icon" />
    <link href="/resources/css/common.min.css" rel="stylesheet" type="text/css" />
</head>
<body>
<div class="wrap">
    <c:import url="/jsp/components/common/welcomeBanner.jsp" />
    <c:import url="/jsp/components/common/header.jsp" />

    <main id="content">
        <section class="section full">
            <div class="component common-error">
                <div class="common-error__wrap">
                    <div class="common-error__floor">
                        <img class="common-error__floor-image" src="/resources/assets/images/main/bn0001.jpg">
                    </div>
                    <div class="common-error__floating">
                        <div class="common-error__title">
                            원하시는 페이지를 찾을 수 없습니다.
                        </div>
                        <div class="common-error__btn-wrap">
                            <a class="common-error__button btn" href="/">메인으로 돌아가기</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </main>

    <c:import url="/jsp/components/common/footer.jsp" />
</div>
<script type="text/javascript" src="/resources/js/common.min.js"></script>
</body>
</html>
