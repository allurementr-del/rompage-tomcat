package rom.controller;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import rom.config.ApiResponse;
import rom.service.ResumeService;

import java.util.Map;

@Slf4j
@Controller
public class RompageController {
	@Autowired
	private ResumeService resumeService;

	@GetMapping("/portfolio")
	public String portfolioPage() {
		log.debug("portfolio portfolio redirect >>> ");
		return "portfolio";
	}

	@GetMapping("/resume")
	public String resumePage(Model model) {
		log.debug("resume resume redirect >>> ");

		ApiResponse<Map<String, Object>> resumeData = resumeService.getPortfolioInfo();

		model.addAttribute("resumeData", resumeData.getData());
		log.debug("resumeProfile json: {}", resumeData.getData());

		return "resume";
	}

	@GetMapping("/ie")
	public String isExplorer() {
		log.debug("isExplorer >>> ");
		return "explorer";
	}
}
