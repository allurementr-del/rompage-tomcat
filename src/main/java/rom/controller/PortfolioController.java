package rom.controller;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import rom.config.ApiResponse;
import rom.service.PortfolioService;
import rom.vo.beanPortfolioList;

import java.util.List;
import java.util.Map;

@Slf4j
@RestController
@RequestMapping("/api/portfolio")
public class PortfolioController {

	@Autowired
	private PortfolioService portfolioService;

	@GetMapping("/list")
	public ApiResponse<List<beanPortfolioList>> getPortfolioList() {
		return portfolioService.getPortfolioList();
	}

	@GetMapping("/info")
	public ApiResponse<Map<String, Object>> getPortfolioInfo(@RequestParam("portfolioId") int portfolioId) {
		return portfolioService.getPortfolioInfo(portfolioId);
	}
}
