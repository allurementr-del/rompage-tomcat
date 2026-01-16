package rom.vo;

/**
 * 
 * @author rom
 * 설명 : 포트폴리오
 * 
 * 최초 작성자 : 조새롬
 * 최초 작설날짜 : 2016-09-01
 * 연락처 : 010-2369-2563
 * 
 * 수정 작성자 : 
 * 최종 수정날짜 : 
 * 수정 목적 : 
 *
 */

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class beanPortfolio {
	private String portfolioId; //포트폴리오 고유 ID
	private String portfolioImg; //포트폴리오 이미지
	private String portfolioTitle; //포트폴리오 제목
	private String contribution; //참여율
	private String portfolioDescription; //포트폴리오 설명
	private String specialNote; //특이사항
	private String startDate; //시작일
	private String endDate; //종료일
	private String orderOrg; //발주처
	private String myRole; //역할
	private String backendStack; //백앤드
	private String frontendStack; //프론트앤드
	private String dbStack; //DB
	private String ideTool; //IDE,형상관리툴
	private String envInfo; //환경
	private String startDateFormatted;
	private String endDateFormatted;
	private String monthsBetween;
}
