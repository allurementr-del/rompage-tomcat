package rom.controller;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestBody;
import rom.config.ApiResponse;
import rom.service.AdminResumeService;
import rom.vo.BeanResumeCareer;
import rom.vo.BeanResumeProfile;

import java.util.Map;

@Slf4j
@RestController
@RequestMapping("/api/resume")
public class AdminResumeController {
    @Autowired
    private AdminResumeService adminResumeService;

    @GetMapping("/profile")
    public ApiResponse<Map<String, Object>> getResumeProfile () {
        return adminResumeService.getResumeProfile();
    }

    @PostMapping("/profile/update")
    public ApiResponse<Map<String, Object>> updateResumeProfile (@RequestBody BeanResumeProfile profile) {
        log.info("update resume profile >>>>>>"+profile);
        return adminResumeService.updateResumeProfile(profile);
    }

    @GetMapping("/career")
    public ApiResponse<Map<String, Object>> getResumeCareer () {
        return adminResumeService.getResumeCareer();
    }

    @PostMapping("/career")
    public ApiResponse<Map<String, Object>> insertResumeCareer (@RequestBody BeanResumeCareer career) {
        log.info("insert resume career >>>>>>"+career);
        return adminResumeService.insertResumeCareer(career);
    }
}
