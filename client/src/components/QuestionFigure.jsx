import React from 'react';
import { getQuestionFigureHtml } from '../utils/questionFigureSvg';

export default React.memo(function QuestionFigure({ question = '', subjectId = '', figure = null }) {
  const html = getQuestionFigureHtml(question, subjectId, figure);
  if (!html) return null;
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
});
