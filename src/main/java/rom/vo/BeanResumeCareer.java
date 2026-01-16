package rom.vo;

import lombok.Data;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Data
public class BeanResumeCareer {
	private int workId;
	private String startDate;
	private String endDate;
	private String companyName;
	private String companyImage;
	private String position;
	private String roleDescription;
	private String startDateFormatted;
	private String endDateFormatted;
	private String monthsBetween;
}
