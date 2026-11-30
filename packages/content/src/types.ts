// Kodfuture içerik tipleri — ana site (kodfuture.com) ve LMS (atolye.kodfuture.com) ortak kullanır.
// Metin bloklarında `kod`, **kalın** ve *italik* desteklenir; `markdown` blokları liste, tablo ve kod bloğu içerebilir.

export type QuizQuestion = {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

export type LessonBlock =
  | { type: "text"; text: string }
  | { type: "heading"; text: string }
  | { type: "markdown"; markdown: string }
  /** `static`: tarayıcıda çalıştırılamaz (terminal, Streamlit, requests…). */
  | { type: "code"; code: string; note?: string; static?: boolean }
  | { type: "exercise"; prompt: string; starter: string; hint?: string }
  /** Öğrenci defteri; açık olanlar LMS'te /defterler altında. */
  | { type: "download"; file: string; title: string; note?: string; locked?: boolean; gift?: boolean }
  | { type: "reveal"; title: string; markdown: string }
  | { type: "tip"; title: string; text: string }
  | { type: "quiz"; questions: QuizQuestion[] };

export type Lesson = {
  slug: string;
  /** Modül içindeki sıra: 0 = modül girişi. */
  bolum: number;
  title: string;
  goal: string;
  /** YouTube video kimliği; video yüklenince doldurulur (boşsa "yakında" gösterilir). */
  youtubeVideoId: string;
  /** YouTube yayın zamanı (ISO, +03:00). Video bu andan sonra sayfaya gömülür. */
  videoYayin: string;
  blocks: LessonBlock[];
};

export type ModuleTopic = { slug: string; title: string };

export type CourseModule = {
  slug: string;
  title: string;
  /** Ücretsiz (herkese açık) modül mü? */
  free: boolean;
  topics: ModuleTopic[];
};

export type Course = {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  audience: string[];
  tools: string[];
  outcomes: string[];
  capstone: string;
  notebook: { file: string; title: string };
  introVideo: { youtubeVideoId: string; videoYayin: string; title: string };
  modules: CourseModule[];
};
