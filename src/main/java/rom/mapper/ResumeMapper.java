package rom.mapper;

import org.apache.ibatis.annotations.Mapper;
import rom.vo.*;

import java.util.List;

@Mapper
public interface ResumeMapper {
    BeanResumeProfile selectResumeProfile();
    List<BeanResumeCareer> selectResumeCareer();
    List<BeanResumeEducation> selectResumeEducation();
    List<BeanResumeLicense> selectResumeLicense();
    List<BeanResumeStack> selectResumeStack();
    List<BeanResumeSchool> selectResumeSchool();
    List<BeanResumeProject> selectResumeProject();
}
