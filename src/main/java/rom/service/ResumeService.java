package rom.service;

import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import rom.config.ApiResponse;
import rom.config.ApiResponseMessages;
import rom.config.DefaultUtil;
import rom.mapper.ResumeMapper;
import rom.vo.*;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Slf4j
@Service
public class ResumeService {
    private final ResumeMapper resumeMapper;

    public ResumeService(ResumeMapper resumeMapper) {
        this.resumeMapper = resumeMapper;
    }

    public ApiResponse<Map<String, Object>> getPortfolioInfo() {

        try{
            Map<String, Object> resume = new HashMap<>();
            BeanResumeProfile resumeProfile = resumeMapper.selectResumeProfile();
            List<BeanResumeCareer> resumeCareer = resumeMapper.selectResumeCareer();
            List<BeanResumeEducation> resumeEducation = resumeMapper.selectResumeEducation();
            List<BeanResumeLicense> resumeLicense = resumeMapper.selectResumeLicense();
            List<BeanResumeStack> resumeStack = resumeMapper.selectResumeStack();
            List<BeanResumeSchool> resumeSchool = resumeMapper.selectResumeSchool();
            List<BeanResumeProject> resumeProject = resumeMapper.selectResumeProject();
            DefaultUtil util = new DefaultUtil();

            if (resumeProfile.getPhone() != null) {
                resumeProfile.setPhoneFormatted(util.formatPhoneNumber(resumeProfile.getPhone()));
            }

            for (BeanResumeCareer career : resumeCareer) {
                if (career.getStartDate() != null) {
                    career.setStartDateFormatted(util.formattedDate(career.getStartDate()));
                }
                if (career.getEndDate() != null) {
                    career.setEndDateFormatted(util.formattedDate(career.getEndDate()));
                }
                if (career.getStartDate() != null) {
                    LocalDate today = LocalDate.now();
                    String formattedDate = today.format(DateTimeFormatter.ofPattern("yyyy-MM-dd"));
                    log.debug("today : " + formattedDate);

                    String monthsBetween = util.monthsBetween(career.getStartDate(), career.getEndDate() != null ? career.getEndDate() : formattedDate );
                    log.debug("monthsBetween : " + monthsBetween);
                    career.setMonthsBetween(monthsBetween);
                }
            }

            for (BeanResumeSchool school : resumeSchool) {
                if (school.getStartDate() != null) {
                    school.setStartDateFormatted(util.formattedDate(school.getStartDate()));
                }
                if (school.getEndDate() != null) {
                    school.setEndDateFormatted(util.formattedDate(school.getEndDate()));
                }
            }
            for (BeanResumeProject project : resumeProject) {
                if (project.getStartDate() != null) {
                    project.setStartDateFormatted(util.formattedDate(project.getStartDate()));
                }
                if (project.getEndDate() != null) {
                    project.setEndDateFormatted(util.formattedDate(project.getEndDate()));
                }
            }

            log.debug("resumeProfile : " + resumeProfile);
            log.debug("resumeCareer : " + resumeCareer);
            log.debug("resumeEducation : " + resumeEducation);
            log.debug("resumeLicense : " + resumeLicense);
            log.debug("resumeStack : " + resumeStack);
            log.debug("resumeSchool : " + resumeSchool);
            log.debug("resumeProject : " + resumeProject);

            resume.put("resumeProfile", resumeProfile);
            resume.put("resumeCareer", resumeCareer);
            resume.put("resumeEducation", resumeEducation);
            resume.put("resumeLicense", resumeLicense);
            resume.put("resumeStack", resumeStack);
            resume.put("resumeSchool", resumeSchool);
            resume.put("resumeProject", resumeProject);

            if (resumeProfile != null) {
                return new ApiResponse<>(ApiResponseMessages.SUCCESS, ApiResponseMessages.API_FETCHED_SUCCESSFULLY, resume);
            } else {
                return new ApiResponse<>(ApiResponseMessages.FAIL, ApiResponseMessages.NO_API_FOUND, java.util.Collections.emptyMap());
            }
        } catch (Exception e) {
            log.error("Error fetching portfolio info", e);
            return new ApiResponse<>(ApiResponseMessages.ERROR, ApiResponseMessages.ERROR_FETCHING_API, java.util.Collections.emptyMap());
        }
    }


}
