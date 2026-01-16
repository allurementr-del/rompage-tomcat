package rom.mapper;

import org.apache.ibatis.annotations.Mapper;
import rom.vo.*;

import java.util.List;

@Mapper
public interface AdminResumeMapper {
    int updateResumeProfile(BeanResumeProfile profile);
    int insertResumeCareer(BeanResumeCareer career);
}
