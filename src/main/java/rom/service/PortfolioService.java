package rom.service;

import lombok.extern.slf4j.Slf4j;
import rom.config.ApiResponse;
import rom.config.ApiResponseMessages;
import rom.config.DefaultUtil;
import rom.mapper.PortfolioMapper;
import org.springframework.stereotype.Service;
import rom.vo.*;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;

@Slf4j
@Service
public class PortfolioService {
    private final PortfolioMapper portfolioMapper;

    public PortfolioService(PortfolioMapper portfolioMapper) {
        this.portfolioMapper = portfolioMapper;
    }

    public ApiResponse<List<beanPortfolioList>> getPortfolioList() {

        try {
            List<beanPortfolioList> portfolioList = portfolioMapper.selectPortfolioList();
            DefaultUtil util = new DefaultUtil();
            if (portfolioList != null && !portfolioList.isEmpty()) {
                for (beanPortfolioList list : portfolioList) {
                    if (list.getStartDate() != null) {
                        list.setStartDateFormatted(util.formattedDate(list.getStartDate()));
                    }
                    if (list.getEndDate() != null) {
                        list.setEndDateFormatted(util.formattedDate(list.getEndDate()));
                    }
                }
                return new ApiResponse<>(ApiResponseMessages.SUCCESS, ApiResponseMessages.API_FETCHED_SUCCESSFULLY, portfolioList);
            } else {
                return new ApiResponse<>(ApiResponseMessages.FAIL, ApiResponseMessages.NO_API_FOUND, java.util.Collections.emptyList());
            }
        } catch (Exception e) {
            log.error("Error fetching portfolio list", e);
            return new ApiResponse<>(ApiResponseMessages.ERROR, ApiResponseMessages.ERROR_FETCHING_API, java.util.Collections.emptyList());
        }
    }

    public ApiResponse<Map<String, Object>> getPortfolioInfo(int portfolioId) {

        try{
            Map<String, Object> portfolio = new HashMap<>();
            DefaultUtil util = new DefaultUtil();
            List<beanPortfolio> portfolioInfo = portfolioMapper.selectPortfolioInfo(portfolioId);
            List<beanPortfolioDetail> portfolioDetail = portfolioMapper.selectPortfolioDetail(portfolioId);
            List<beanPortfolioQuestion> portfolioQuestion = portfolioMapper.selectPortfolioQuestion(portfolioId);
            List<beanPortfolioPageInfo> portfolioPrevInfo = portfolioMapper.selectPortfolioPrevInfo(portfolioId);
            List<beanPortfolioPageInfo> portfolioNextInfo = portfolioMapper.selectPortfolioNextInfo(portfolioId);

            if (portfolioInfo != null && !portfolioInfo.isEmpty()) {
                for (beanPortfolio info : portfolioInfo) {
                    if (info.getStartDate() != null) {
                        info.setStartDateFormatted(util.formattedDate(info.getStartDate()));
                    }
                    if (info.getEndDate() != null) {
                        info.setEndDateFormatted(util.formattedDate(info.getEndDate()));
                    }
                    if (info.getStartDate() != null) {
                        LocalDate today = LocalDate.now();
                        String formattedDate = today.format(DateTimeFormatter.ofPattern("yyyy-MM-dd"));
                        log.debug("today : " + formattedDate);

                        String monthsBetween = util.monthsBetween(info.getStartDate(), info.getEndDate() != null ? info.getEndDate() : formattedDate );
                        log.debug("monthsBetween : " + monthsBetween);
                        info.setMonthsBetween(monthsBetween);
                    }
                }
            }

            portfolio.put("portfolioInfo", portfolioInfo);
            portfolio.put("portfolioDetail", portfolioDetail);
            portfolio.put("portfolioQuestion", portfolioQuestion);
            portfolio.put("portfolioPrevInfo", portfolioPrevInfo);
            portfolio.put("portfolioNextInfo", portfolioNextInfo);



            if (portfolioInfo != null && !portfolioInfo.isEmpty()) {
                return new ApiResponse<>(ApiResponseMessages.SUCCESS, ApiResponseMessages.API_FETCHED_SUCCESSFULLY, portfolio);
            } else {
                return new ApiResponse<>(ApiResponseMessages.FAIL, ApiResponseMessages.NO_API_FOUND, java.util.Collections.emptyMap());
            }
        } catch (Exception e) {
            log.error("Error fetching portfolio info", e);
            return new ApiResponse<>(ApiResponseMessages.ERROR, ApiResponseMessages.ERROR_FETCHING_API, java.util.Collections.emptyMap());
        }
    }

}
