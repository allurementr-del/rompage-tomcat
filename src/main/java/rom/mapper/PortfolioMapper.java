package rom.mapper;

import org.apache.ibatis.annotations.Mapper;
import rom.vo.*;

import java.util.List;
import java.util.Map;

@Mapper
public interface PortfolioMapper {
    // 포트폴리오 목록 조회
    List<beanPortfolioList> selectPortfolioList();
    List<beanPortfolio> selectPortfolioInfo(int portfolioId);
    List<beanPortfolioDetail> selectPortfolioDetail(int portfolioId);
    List<beanPortfolioQuestion> selectPortfolioQuestion(int portfolioId);
    List<beanPortfolioPageInfo> selectPortfolioPrevInfo(int portfolioId);
    List<beanPortfolioPageInfo> selectPortfolioNextInfo(int portfolioId);
}
