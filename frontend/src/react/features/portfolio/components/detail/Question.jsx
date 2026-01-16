import { useState, useEffect, useRef } from 'react';
import { useDetailContext } from '@portfolio/store/portfolioDetailContext';

const Question = () => {
  const { result } = useDetailContext();
  const { portfolioQuestion } = result;
  const [openId, setOpenId] = useState(null);
  const answerRefs = useRef([]);

  useEffect(() => {
    answerRefs.current.forEach(ref => {
      if (ref) {
        ref.style.setProperty('--max-height', `${ref.scrollHeight}px`);
      }
    });
  }, [portfolioQuestion]);

  if (!portfolioQuestion.length) return null;

  return (
    <section className="portfolio-detail-question mt-150">
      <div className="portfolio-detail-question__wrap">
        <div className="portfolio-detail-question__title-box">
          <h3>프로젝트를 성공적으로 완료하면서 느꼈던 점을 알려드릴게요</h3>
          <p className="portfolio-detail-question__subtext">
            이번 프로젝트로 인해 저는 한단계 더 성장했어요
          </p>
        </div>
        <div className="portfolio-detail-question__qna-box">
          {portfolioQuestion.map(({ questionId, question, answer }, idx) => {
            return (
              <div key={questionId} className="portfolio-detail-question__accordion">
                <button
                  className={`portfolio-detail-question__accordion-btn${openId === questionId ? ' is-open' : ''}`}
                  onClick={() => setOpenId(openId === questionId ? null : questionId)}>
                  {question}
                </button>
                <div
                  className={`portfolio-detail-question__accordion-answer${openId === questionId ? ' is-open' : ''}`}
                  ref={el => (answerRefs.current[idx] = el)}>
                  <p className="portfolio-detail-question__accordion-text">{answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Question;
