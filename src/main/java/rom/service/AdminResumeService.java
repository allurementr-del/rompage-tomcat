package rom.service;

import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import rom.config.ApiResponse;
import rom.config.ApiResponseMessages;
import rom.config.DefaultUtil;
import rom.mapper.ResumeMapper;
import rom.mapper.AdminResumeMapper;
import rom.vo.*;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Slf4j
@Service
public class AdminResumeService {
    private final ResumeMapper resumeMapper;
    private final AdminResumeMapper adminResumeMapper;

    public AdminResumeService(ResumeMapper resumeMapper, AdminResumeMapper adminResumeMapper) {
        this.resumeMapper = resumeMapper;
        this.adminResumeMapper = adminResumeMapper;
    }

    public ApiResponse<Map<String, Object>> getResumeProfile() {

        try{
            Map<String, Object> resume = new HashMap<>();
            BeanResumeProfile resumeProfile = resumeMapper.selectResumeProfile();
            DefaultUtil util = new DefaultUtil();

            if (resumeProfile.getPhone() != null) {
                resumeProfile.setPhoneFormatted(util.formatPhoneNumber(resumeProfile.getPhone()));
            }


            log.debug("resumeProfile : " + resumeProfile);

            resume.put("resumeProfile", resumeProfile);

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

    public ApiResponse<Map<String, Object>> getResumeCareer(){
        try {
            Map<String, Object> career = new HashMap<>();
            List<BeanResumeCareer> resumeCareer = resumeMapper.selectResumeCareer();
            if (resumeCareer != null) {
                log.info("resumeCareer: " + resumeCareer);
                career.put("resumeCareer", resumeCareer);
                return new ApiResponse<>(ApiResponseMessages.SUCCESS, ApiResponseMessages.API_FETCHED_SUCCESSFULLY, career);
            } else {
                return new ApiResponse<>(ApiResponseMessages.FAIL, ApiResponseMessages.NO_API_FOUND, java.util.Collections.emptyMap());
            }
        } catch (Exception e) {
            log.error("Error fetching portfolio info", e);
            return new ApiResponse<>(ApiResponseMessages.ERROR, ApiResponseMessages.ERROR_FETCHING_API, java.util.Collections.emptyMap());
        }
    }

    @Transactional
    public ApiResponse<Map<String, Object>> updateResumeProfile(BeanResumeProfile profile) {
        try {
            log.info("update resume profile 22222 >>>>>> {} ", profile);
            int result = adminResumeMapper.updateResumeProfile(profile);
            log.info("update resume profile result >>>>>>", result);
            if (result > 0) {
                return new ApiResponse<>(ApiResponseMessages.SUCCESS, ApiResponseMessages.API_FETCHED_SUCCESSFULLY, java.util.Collections.emptyMap());
            }else {

                return new ApiResponse<>(ApiResponseMessages.FAIL, ApiResponseMessages.NO_API_FOUND, java.util.Collections.emptyMap());
            }
        } catch (Exception e) {
            log.error("Error fetching portfolio info", e);
            return new ApiResponse<>(ApiResponseMessages.ERROR, ApiResponseMessages.ERROR_FETCHING_API, java.util.Collections.emptyMap());
        }
    }

    @Transactional
    public ApiResponse<Map<String, Object>> insertResumeCareer(BeanResumeCareer career) {
        try {
            log.info("update resume career 22222 >>>>>> {} ", career);
            int result = adminResumeMapper.insertResumeCareer(career);
            log.info("update resume career result >>>>>>", result);
            if (result > 0) {
                return new ApiResponse<>(ApiResponseMessages.SUCCESS, ApiResponseMessages.API_FETCHED_SUCCESSFULLY, java.util.Collections.emptyMap());
            }else {

                return new ApiResponse<>(ApiResponseMessages.FAIL, ApiResponseMessages.NO_API_FOUND, java.util.Collections.emptyMap());
            }
        } catch (Exception e) {
            log.error("Error fetching portfolio info", e);
            return new ApiResponse<>(ApiResponseMessages.ERROR, ApiResponseMessages.ERROR_FETCHING_API, java.util.Collections.emptyMap());
        }
    }

}
