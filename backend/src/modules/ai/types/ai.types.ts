export interface IProjectReview {
  projectName: string;
  rating: string;
  feedback: string;
}

export interface IATSInterviewQuestion {
  question: string;
  reason: string;
}

export interface IATSAnalysisResponse {
  score: number;
  summary: string;
  strengths: string[];
  weaknesses: string[];
  improvements: string[];
  missingKeywords: string[];
  projectReview: IProjectReview[];
  interviewQuestions: IATSInterviewQuestion[];
}
