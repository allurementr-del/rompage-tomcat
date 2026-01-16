package rom.vo;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class beanPortfolioList {
	private String portfolioId; //포트폴리오 고유 ID
	private String portfolioThumbnail; //포트폴리오 썸네일
	private String portfolioTitle; //포트폴리오 제목
	private String startDate; //시작일
	private String endDate; //종료일
	private String startDateFormatted; //종료일
	private String endDateFormatted; //종료일

}
