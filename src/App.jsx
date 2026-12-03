import { useState } from 'react';

const TOPIC_PRESETS = [
  'Top skills of a property agent in 2025',
  'Property Market updates in Jakarta',
  'KPR (Mortgage) Approval & Refinancing Basics',
  'PropTech & AI Tools in Real Estate',
];

const QUESTION_COUNTS = [3, 5, 7];
const DIFFICULTIES = ['Beginner', 'Intermediate', 'Advanced'];
const LANGUAGES = ['English', 'Bahasa Indonesia'];
const OPTION_LABELS = ['A', 'B', 'C', 'D'];

const SAMPLE_QUIZZES = {
  English: {
    quizTitle: '99 Group Core Competency: KPR, PropTech & Advisory Excellence',
    topic: 'KPR (Mortgage) Approval & Agent Advisory',
    difficulty: 'Intermediate',
    questions: [
      {
        id: 1,
        question:
          'A first-time homebuyer on Rumah123 wants to apply for a KPR, but their monthly debt-to-income (DTI / DSR) ratio is currently 48%. What is the best advisory step an agent should recommend before submitting to partner banks?',
        options: [
          'Advise them to apply to five banks simultaneously on the same day to maximize odds',
          'Suggest reducing existing short-term consumer debt or adding a spouse as co-borrower (joint income) to bring DSR within typical 30%–40% bank thresholds',
          'Recommend hiding credit card balances on the application form',
          'Tell the buyer to wait 12 months before browsing any property listings',
        ],
        correctAnswerIndex: 1,
        explanation:
          'Indonesian partner banks typically evaluate Debt Service Ratio (DSR) around 30%–40% of net monthly income. Paying down high-installment consumer loans or structuring a joint-income KPR application improves approval eligibility ethically and follows standard mortgage pre-qualification best practices.',
      },
      {
        id: 2,
        question:
          'When publishing a primary or secondary property listing on 99.co or Rumah123, which listing practice most directly increases qualified buyer inquiries?',
        options: [
          'Using watermarked screenshots and omitting the property floor area to encourage phone calls',
          'Uploading high-resolution natural-light photos, verified SHM/HGB certificate status, accurate land/building specs, and clear nearby transit/amenity details',
          'Listing the price at Rp 1 to appear at the top of lowest-price sort filters',
          'Copying generic developer brochure text without mentioning unit condition or facing direction',
        ],
        correctAnswerIndex: 1,
        explanation:
          'PropTech marketplace data consistently shows that complete, transparent listings with clear legal status (SHM/HGB), accurate sizing (LT/LB), and quality visuals build buyer trust and drive higher conversion from impressions to qualified WhatsApp/lead inquiries.',
      },
      {
        id: 3,
        question:
          'During an introductory call with a lead generated from a digital portal, how should a consultative 99 Group partner agent handle the first 3 minutes?',
        options: [
          'Immediately push for a booking fee transfer before understanding the buyer’s needs',
          'Ask discovery questions covering budget/KPR readiness, preferred commute or school zones, timeline, and must-have property criteria',
          'Send 25 unrelated PDF brochures without context',
          'Only discuss commission fees and agency exclusivity',
        ],
        correctAnswerIndex: 1,
        explanation:
          'Consultative selling starts with structured lead qualification—matching budget, financing readiness, location priorities, and timeline—so agents recommend relevant units faster and build long-term client confidence.',
      },
      {
        id: 4,
        question:
          'A homeowner whose 3-year fixed KPR rate is expiring and moving to a higher floating rate asks about KPR Take Over (refinancing). What key cost factor must they evaluate alongside the new promotional fixed rate?',
        options: [
          'Only the bank’s mobile app rating on the app store',
          'Early repayment penalty from the current bank, plus notary/APHT, appraisal, provision, and administration fees at the new bank',
          'Whether the house exterior paint color meets refinancing guidelines',
          'The developer’s original launch price from ten years ago',
        ],
        correctAnswerIndex: 1,
        explanation:
          'Best-practice KPR refinancing analysis compares total interest savings over the new fixed period against switching costs—specifically early settlement penalties, appraisal, notary/APHT, and bank provision fees.',
      },
      {
        id: 5,
        question:
          'How can a real estate sales team responsibly use AI tools within a PropTech CRM workflow?',
        options: [
          'Fabricate historical transaction prices to pressure buyers into quick decisions',
          'Draft personalized follow-up messages, summarize client preferences, and benchmark neighborhood price-per-sqm trends while verifying all figures before sending',
          'Upload unredacted client KTP and NPWP documents to public third-party chat tools',
          'Replace in-person property viewings and legal document checks completely',
        ],
        correctAnswerIndex: 1,
        explanation:
          'AI accelerates agent productivity for follow-ups, lead profiling, and market comps, but industry best practice requires protecting client PII (KTP/NPWP) and human-verifying pricing and legal facts.',
      },
    ],
  },
  'Bahasa Indonesia': {
    quizTitle: 'Kompetensi Inti 99 Group: KPR, PropTech & Konsultasi Agen',
    topic: 'Dasar Persetujuan KPR & Keterampilan Agen Properti',
    difficulty: 'Intermediate',
    questions: [
      {
        id: 1,
        question:
          'Seorang pembeli rumah pertama di Rumah123 ingin mengajukan KPR, namun rasio cicilan terhadap penghasilan (DSR) saat ini mencapai 48%. Langkah konsultasi terbaik apa yang sebaiknya disarankan agen sebelum pengajuan ke bank rekanan?',
        options: [
          'Menyarankan pengajuan ke lima bank sekaligus pada hari yang sama',
          'Menyarankan pelunasan cicilan konsumtif jangka pendek terlebih dahulu atau menggunakan skema joint income bersama pasangan agar DSR masuk kisaran 30%–40%',
          'Meminta pembeli tidak mencantumkan tagihan kartu kredit pada formulir bank',
          'Menyarankan pembeli menunda mencari properti selama 12 bulan',
        ],
        correctAnswerIndex: 1,
        explanation:
          'Bank penyalur KPR umumnya mensyaratkan Debt Service Ratio (DSR) di kisaran 30%–40% dari penghasilan bersih bulanan. Mengurangi utang konsumtif atau mengajukan joint income adalah praktik terbaik pra-kualifikasi KPR.',
      },
      {
        id: 2,
        question:
          'Saat menayangkan iklan properti di Rumah123 atau 99.co, praktik mana yang paling efektif meningkatkan kualitas leads pembeli?',
        options: [
          'Mengunggah foto dengan watermark besar dan menyembunyikan luas bangunan',
          'Menampilkan foto beresolusi tinggi dengan pencahayaan baik, status sertifikat (SHM/HGB) yang jelas, spesifikasi LT/LB akurat, serta akses transportasi terdekat',
          'Memasang harga Rp 1 agar muncul di urutan teratas filter harga termurah',
          'Menyalin teks brosur umum tanpa menjelaskan kondisi aktual unit',
        ],
        correctAnswerIndex: 1,
        explanation:
          'Data marketplace PropTech menunjukkan bahwa kelengkapan informasi legalitas (SHM/HGB), spesifikasi akurat, dan foto autentik meningkatkan kepercayaan calon pembeli serta rasio konversi leads.',
      },
      {
        id: 3,
        question:
          'Saat pertama kali menghubungi leads dari portal properti digital, bagaimana agen konsultatif 99 Group sebaiknya mengelola 3 menit pertama percakapan?',
        options: [
          'Langsung meminta transfer booking fee sebelum memahami kebutuhan pembeli',
          'Melakukan sesi tanya jawab terstruktur mengenai anggaran/kesiapan KPR, area prioritas, target waktu pindah, dan spesifikasi hunian yang dibutuhkan',
          'Mengirimkan 25 brosur PDF acak tanpa penjelasan',
          'Hanya membahas besaran komisi sejak awal telepon',
        ],
        correctAnswerIndex: 1,
        explanation:
          'Penjualan konsultatif dimulai dengan kualifikasi leads yang tepat—memahami anggaran, kesiapan pembiayaan, lokasi, dan urgensi—agar rekomendasi unit lebih akurat dan membangun kepercayaan klien.',
      },
      {
        id: 4,
        question:
          'Pemilik rumah yang masa bunga fixed KPR 3 tahunnya berakhir dan masuk ke bunga floating berencana melakukan KPR Take Over. Komponen biaya apa yang wajib dihitung selain suku bunga promo bank baru?',
        options: [
          'Hanya rating aplikasi mobile banking bank tujuan',
          'Penalti pelunasan dipercepat dari bank lama, serta biaya appraisal, notaris/APHT, provisi, dan administrasi di bank baru',
          'Warna cat eksterior rumah sesuai standar refinancing',
          'Harga peluncuran awal developer sepuluh tahun lalu',
        ],
        correctAnswerIndex: 1,
        explanation:
          'Analisis KPR Take Over yang sehat membandingkan potensi penghematan bunga selama masa fixed baru terhadap seluruh biaya alih kredit seperti penalti pelunasan, appraisal, notaris/APHT, dan provisi.',
      },
      {
        id: 5,
        question:
          'Bagaimana tim penjualan properti sebaiknya memanfaatkan AI dalam alur kerja CRM PropTech secara bertanggung jawab?',
        options: [
          'Membuat data harga transaksi palsu untuk menekan pembeli agar cepat menutup transaksi',
          'Menyusun draf pesan tindak lanjut personal, merangkum preferensi klien, dan memetakan tren harga per meter persegi dengan tetap memverifikasi akurasi data',
          'Mengunggah foto KTP dan NPWP klien tanpa sensor ke alat AI publik',
          'Menghilangkan proses survei lokasi dan verifikasi dokumen legalitas sepenuhnya',
        ],
        correctAnswerIndex: 1,
        explanation:
          'AI meningkatkan produktivitas agen dalam komunikasi dan riset pasar, namun praktik terbaik industri mewajibkan perlindungan data pribadi klien (KTP/NPWP) serta verifikasi manual atas harga dan legalitas.',
      },
    ],
  },
};

function formatQuizAsPlainText(quiz) {
  const lines = [
    quiz.quizTitle,
    `Topic: ${quiz.topic} | Difficulty: ${quiz.difficulty}`,
    '='.repeat(60),
    '',
  ];

  quiz.questions.forEach((q, idx) => {
    lines.push(`${idx + 1}. ${q.question}`);
    q.options.forEach((opt, optIdx) => {
      lines.push(`   ${OPTION_LABELS[optIdx]}. ${opt}`);
    });
    lines.push(`   Correct Answer: ${OPTION_LABELS[q.correctAnswerIndex]}. ${q.options[q.correctAnswerIndex]}`);
    lines.push(`   Explanation: ${q.explanation}`);
    lines.push('');
  });

  return lines.join('\n');
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
}

export default function App() {
  const [topic, setTopic] = useState(TOPIC_PRESETS[0]);
  const [numQuestions, setNumQuestions] = useState(5);
  const [difficulty, setDifficulty] = useState('Intermediate');
  const [language, setLanguage] = useState('English');

  const [quiz, setQuiz] = useState(null);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  async function handleGenerateQuiz(e) {
    e.preventDefault();
    const trimmedTopic = topic.trim();
    if (!trimmedTopic) {
      setError('Please enter a topic or select one of the preset topics.');
      return;
    }

    setIsLoading(true);
    setError('');
    setCopied(false);

    try {
      const response = await fetch('/api/generate-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: trimmedTopic,
          numQuestions,
          difficulty,
          language,
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      const payload = contentType.includes('application/json') ? await response.json() : null;

      if (!response.ok) {
        const message =
          payload?.error ||
          (response.status === 404
            ? 'API endpoint /api/generate-quiz is unavailable. Run "vercel dev" for full-stack local testing, or click "Load Sample Quiz" to test offline.'
            : `Request failed with status ${response.status}.`);
        throw new Error(message);
      }

      if (!payload || !Array.isArray(payload.questions) || payload.questions.length === 0) {
        throw new Error('Received an invalid quiz payload from the server.');
      }

      setQuiz(payload);
      setSelectedAnswers({});
      setIsSubmitted(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to generate quiz. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  function handleLoadSampleQuiz() {
    const sample = SAMPLE_QUIZZES[language] || SAMPLE_QUIZZES.English;
    setQuiz(sample);
    setTopic(sample.topic);
    setSelectedAnswers({});
    setIsSubmitted(false);
    setError('');
    setCopied(false);
  }

  function handleSelectOption(questionId, optionIndex) {
    if (isSubmitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  }

  function handleSubmitQuiz() {
    if (!quiz) return;
    setIsSubmitted(true);
  }

  function handleReset() {
    setQuiz(null);
    setSelectedAnswers({});
    setIsSubmitted(false);
    setError('');
    setCopied(false);
  }

  async function handleCopyQuiz() {
    if (!quiz) return;
    try {
      await copyTextToClipboard(formatQuizAsPlainText(quiz));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setError('Could not access clipboard. Please copy the quiz manually.');
    }
  }

  const totalQuestions = quiz?.questions?.length || 0;
  const answeredCount = quiz ? Object.keys(selectedAnswers).length : 0;
  const score = quiz
    ? quiz.questions.reduce(
        (acc, q) => (selectedAnswers[q.id] === q.correctAnswerIndex ? acc + 1 : acc),
        0
      )
    : 0;

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="container topbar-inner">
          <div className="brand">
            <div className="brand-badge" aria-hidden="true">
              99
            </div>
            <div>
              <h1 className="brand-title">99 Group Employee Quiz Builder</h1>
              <p className="brand-subtitle">
                L&amp;D Assessment Studio &middot; Rumah123 &amp; 99.co
              </p>
            </div>
          </div>
          <span className="pill-tag">Powered by Gemini 2.5 Flash</span>
        </div>
      </header>

      <main className="container main-content">
        <section className="card builder-card" aria-label="Quiz configuration">
          <div className="section-header">
            <h2>Create a Training Quiz</h2>
            <p>
              Generate scenario-based property &amp; PropTech assessments tailored for 99 Group
              employees and partner agents.
            </p>
          </div>

          <form onSubmit={handleGenerateQuiz} className="builder-form">
            <div className="field-group">
              <label htmlFor="topic-input" className="field-label">
                Quiz Topic
              </label>
              <input
                id="topic-input"
                type="text"
                className="text-input"
                placeholder="e.g., Top skills of a property agent in 2025"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                disabled={isLoading}
              />
              <div className="presets-row" aria-label="Quick-fill topic presets">
                {TOPIC_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    className={`chip ${topic === preset ? 'chip-active' : ''}`}
                    onClick={() => setTopic(preset)}
                    disabled={isLoading}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            <div className="controls-grid">
              <div className="field-group">
                <label htmlFor="num-questions" className="field-label">
                  Number of Questions
                </label>
                <select
                  id="num-questions"
                  className="select-input"
                  value={numQuestions}
                  onChange={(e) => setNumQuestions(Number(e.target.value))}
                  disabled={isLoading}
                >
                  {QUESTION_COUNTS.map((count) => (
                    <option key={count} value={count}>
                      {count} Questions
                    </option>
                  ))}
                </select>
              </div>

              <div className="field-group">
                <label htmlFor="difficulty" className="field-label">
                  Difficulty
                </label>
                <select
                  id="difficulty"
                  className="select-input"
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                  disabled={isLoading}
                >
                  {DIFFICULTIES.map((level) => (
                    <option key={level} value={level}>
                      {level}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field-group">
                <label htmlFor="language" className="field-label">
                  Language
                </label>
                <select
                  id="language"
                  className="select-input"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  disabled={isLoading}
                >
                  {LANGUAGES.map((lang) => (
                    <option key={lang} value={lang}>
                      {lang}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {error && (
              <div className="alert-error" role="alert">
                <strong>Notice:</strong> {error}
              </div>
            )}

            <div className="actions-row">
              <button type="submit" className="btn btn-primary" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <span className="spinner" aria-hidden="true" />
                    Generating Quiz...
                  </>
                ) : (
                  'Generate Quiz'
                )}
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleLoadSampleQuiz}
                disabled={isLoading}
              >
                Load Sample Quiz
              </button>
            </div>
          </form>
        </section>

        {quiz && (
          <section className="quiz-section" aria-label="Interactive quiz">
            <div className="card quiz-header-card">
              <div className="quiz-meta">
                <span className="meta-badge">{quiz.difficulty}</span>
                <span className="meta-topic">{quiz.topic}</span>
              </div>
              <h2 className="quiz-title">{quiz.quizTitle}</h2>

              <div className="quiz-toolbar">
                <span className="progress-text">
                  {isSubmitted
                    ? `Final Score: ${score} / ${totalQuestions} (${Math.round(
                        (score / totalQuestions) * 100
                      )}%)`
                    : `Answered: ${answeredCount} / ${totalQuestions}`}
                </span>

                <div className="toolbar-buttons">
                  <button type="button" className="btn btn-outline" onClick={handleCopyQuiz}>
                    {copied ? 'Copied to Clipboard!' : 'Copy Quiz as Plain Text'}
                  </button>
                  <button type="button" className="btn btn-ghost" onClick={handleReset}>
                    Reset / New Topic
                  </button>
                </div>
              </div>

              {isSubmitted && (
                <div className="score-banner" role="status">
                  <div>
                    <strong>Assessment Complete:</strong> You scored{' '}
                    <span className="score-highlight">
                      {score} / {totalQuestions}
                    </span>
                    . Review the highlighted answers and property industry explanations below.
                  </div>
                </div>
              )}
            </div>

            <div className="questions-list">
              {quiz.questions.map((q, qIndex) => {
                const userSelection = selectedAnswers[q.id];
                const isCorrect = userSelection === q.correctAnswerIndex;

                return (
                  <article key={q.id} className="card question-card">
                    <div className="question-head">
                      <span className="question-number">Question {qIndex + 1}</span>
                      {isSubmitted && (
                        <span
                          className={`status-badge ${
                            userSelection === undefined
                              ? 'status-neutral'
                              : isCorrect
                              ? 'status-correct'
                              : 'status-wrong'
                          }`}
                        >
                          {userSelection === undefined
                            ? 'Not Answered'
                            : isCorrect
                            ? 'Correct'
                            : 'Incorrect'}
                        </span>
                      )}
                    </div>

                    <h3 className="question-text">{q.question}</h3>

                    <div className="options-list" role="radiogroup" aria-label={`Question ${qIndex + 1}`}>
                      {q.options.map((option, optIndex) => {
                        const isSelected = userSelection === optIndex;
                        const isAnswerCorrect = optIndex === q.correctAnswerIndex;

                        let optionClass = 'option-btn';
                        if (isSubmitted) {
                          if (isAnswerCorrect) {
                            optionClass += ' option-correct';
                          } else if (isSelected && !isAnswerCorrect) {
                            optionClass += ' option-wrong';
                          }
                        } else if (isSelected) {
                          optionClass += ' option-selected';
                        }

                        return (
                          <button
                            key={optIndex}
                            type="button"
                            className={optionClass}
                            onClick={() => handleSelectOption(q.id, optIndex)}
                            disabled={isSubmitted}
                            aria-pressed={isSelected}
                          >
                            <span className="option-letter">{OPTION_LABELS[optIndex]}</span>
                            <span className="option-label">{option}</span>
                          </button>
                        );
                      })}
                    </div>

                    {isSubmitted && (
                      <div className="explanation-box">
                        <span className="explanation-title">Industry Best-Practice Explanation</span>
                        <p>{q.explanation}</p>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>

            <div className="quiz-footer">
              {!isSubmitted ? (
                <button
                  type="button"
                  className="btn btn-accent btn-lg"
                  onClick={handleSubmitQuiz}
                >
                  Submit Answers
                </button>
              ) : (
                <div className="actions-row">
                  <button type="button" className="btn btn-outline" onClick={handleCopyQuiz}>
                    {copied ? 'Copied to Clipboard!' : 'Copy Quiz as Plain Text'}
                  </button>
                  <button type="button" className="btn btn-primary" onClick={handleReset}>
                    Reset / New Topic
                  </button>
                </div>
              )}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
