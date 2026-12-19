export type SupportedLang = string;

export interface GlossaryTerm {
  term: string;
  meaning: string;
}

export interface ConceptCardData {
  id: string;
  badge: string;
  title: string;
  summary: string;
  analogy?: {
    title: string;
    body: string;
  };
  keyPoints?: {
    label: string;
    text: string;
  }[];
  glossary?: GlossaryTerm[];
  callout?: {
    tone: "tip" | "warning" | "note";
    title: string;
    body: string;
  };
}

export type VariableStatus =
  | "active"
  | "mutated"
  | "moved"
  | "borrowed"
  | "cloned"
  | "dropped"
  | "error";

export interface VariableState {
  name: string;
  typeLabel: string;
  value: string;
  location: "stack" | "heap" | "ref";
  status: VariableStatus;
  note?: string;
  heapId?: string;
  heapValue?: string;
}

export interface WalkthroughStep {
  title: string;
  description: string;
  highlightLines: number[];
  lineStatus?: "normal" | "success" | "warning" | "error";
  variables?: VariableState[];
  consoleOutput?: string[];
}

export interface CodeWalkthroughData {
  id: string;
  title: string;
  subtitle?: string;
  filename: string;
  code: string;
  playgroundCode?: string;
  steps: WalkthroughStep[];
}

export interface QuizOption {
  id: string;
  label: string;
  code?: string;
}

export interface MiniQuizData {
  id: string;
  kind: "guess-output" | "find-error" | "concept-check";
  title: string;
  prompt: string;
  codeSnippet?: string;
  showLineNumbers?: boolean;
  options: QuizOption[];
  correctOptionId: string;
  explanation: string;
}

export interface PlaygroundSectionData {
  id: string;
  title: string;
  description: string;
  code: string;
  label?: string;
}

export interface SetupCommand {
  label?: string;
  command: string;
  expectedOutput?: string;
}

export interface SetupLink {
  label: string;
  href: string;
}

export interface SetupStepItem {
  id: string;
  title: string;
  description: string;
  commands?: SetupCommand[];
  links?: SetupLink[];
  note?: string;
}

export interface SetupPlatformOption {
  id: string;
  label: string;
  steps: SetupStepItem[];
}

export interface SetupWalkthroughData {
  id: string;
  badge?: string;
  title: string;
  subtitle?: string;
  defaultPlatformId?: string;
  platforms: SetupPlatformOption[];
  skipNote?: {
    title: string;
    body: string;
    linkLabel?: string;
    linkHref?: string;
  };
}

export interface ChallengeChecklistItem {
  id: string;
  text: string;
}

export type ChallengeLevel = "mudah" | "menengah" | "bonus";

export interface ChallengeCardData {
  id: string;
  level: ChallengeLevel;
  title: string;
  scenario: string;
  checklist: ChallengeChecklistItem[];
  hints: string[];
  solutionCode: string;
  solutionFilename?: string;
  solutionExplanation: string;
}

export type LessonSection =
  | { type: "concept"; data: ConceptCardData }
  | { type: "setup"; data: SetupWalkthroughData }
  | { type: "walkthrough"; data: CodeWalkthroughData }
  | { type: "playground"; data: PlaygroundSectionData }
  | { type: "quiz"; data: MiniQuizData }
  | { type: "challenge"; data: ChallengeCardData };

export interface LessonData {
  slug: string;
  moduleId: string;
  moduleNumber: number;
  order: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  estimatedMinutes: number;
  objectives: string[];
  sections: LessonSection[];
}

export interface ModuleData {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  description: string;
  status: "active" | "coming-soon";
  lessonSlugs: string[];
  previewTopics?: string[];
}

export interface CheatSheetEntry {
  id: string;
  title: string;
  category: string;
  summary: string;
  code: string;
  note?: string;
  tags: string[];
  playgroundCode?: string;
}

export interface LanguageCourse {
  lang: string;
  name: string;
  tagline: string;
  accentLabel: string;
  editionLabel?: string;
  modules: ModuleData[];
  lessons: LessonData[];
  cheatSheetCategories: string[];
  cheatSheet: CheatSheetEntry[];
}
