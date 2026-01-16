package rom.vo;

import lombok.Data;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Data
public class BeanResumeProfile {
	private String name;
	private String engName;
	private String birth;
	private String phone;
	private String email;
	private String resumeImage;
	private String resumeFile;
	private String phoneFormatted;
}
