export interface User {
  uid: string;
  name: string;
  surname: string;
  role: 'student' | 'admin' | string;
  enrolledAt?: any;
}

export interface Chapter {
  title: string;
  content?: string; // Legacy support
  pages?: string[];
}

export interface Module {
  id: string;
  title: string;
  chapters: Chapter[];
}

export interface CourseData {
  modules: Module[];
}

export interface AdminParams {
  pageCount: number;
  instructions: string;
}

export interface IAContext {
  title: string;
  moduleTitle: string;
}

export type IAMode = 'chapter_generate' | 'chapter_update';

export interface GeminiResponse {
  pages?: string[];
  error?: string;
}
