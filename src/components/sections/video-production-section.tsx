'use client';

import * as React from 'react';
import {
  Film,
  Sparkles,
  CheckCircle2,
  Check,
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { submitLeadAction } from '@/server/actions/leads';
import { reachGoal } from '@/components/common/metrika';
import { useI18n } from '@/i18n';
import { videoProductionTranslations } from '@/i18n/locales/sections/video';

interface VideoQuizState {
  step: number;
  purpose: string;
  duration: string;
  deadline: string;
  priority: string;
  phone: string;
  agree: boolean;
}

export function VideoProductionSection() {
  const { language, t } = useI18n();
  const tLoc = videoProductionTranslations[language] || videoProductionTranslations.ru;

  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [submitError, setSubmitError] = React.useState(false);

  const [quizData, setQuizData] = React.useState<VideoQuizState>({
    step: 1,
    purpose: '',
    duration: '',
    deadline: '',
    priority: '',
    phone: '',
    agree: true,
  });

  // Инициализация значений по умолчанию при смене языка или открытии
  React.useEffect(() => {
    setQuizData((prev) => ({
      ...prev,
      purpose: prev.purpose || tLoc.step1.options[0],
      duration: prev.duration || tLoc.step2.options[1],
      deadline: prev.deadline || tLoc.step3.options[1],
      priority: prev.priority || tLoc.step4.options[3],
    }));
  }, [language, tLoc]);

  const handleNext = () => {
    setQuizData((prev) => ({ ...prev, step: Math.min(prev.step + 1, 5) }));
  };

  const handlePrev = () => {
    setQuizData((prev) => ({ ...prev, step: Math.max(prev.step - 1, 1) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quizData.phone.trim()) return;

    setIsLoading(true);
    setSubmitError(false);
    try {
      const formData = new FormData();
      formData.append('phone', quizData.phone);
      formData.append('agreeToPolicy', String(quizData.agree));
      formData.append(
        'message',
        [
          'Заявка на видео',
          quizData.purpose || tLoc.step1.options[0],
          quizData.duration || tLoc.step2.options[1],
          quizData.deadline || tLoc.step3.options[1],
          quizData.priority || tLoc.step4.options[3],
        ].join(' | ')
      );

      const res = await submitLeadAction(null, formData);
      if (res.success) {
        setIsSubmitted(true);
        reachGoal('lead_sent');
      } else {
        setSubmitError(true);
      }
    } catch (err) {
      console.error('Quiz submit error:', err);
      setSubmitError(true);
    } finally {
      setIsLoading(false);
    }
  };

  const resetQuiz = () => {
    setIsSubmitted(false);
    setQuizData({
      step: 1,
      purpose: tLoc.step1.options[0],
      duration: tLoc.step2.options[1],
      deadline: tLoc.step3.options[1],
      priority: tLoc.step4.options[3],
      phone: '',
      agree: true,
    });
  };

  const currentPurpose = quizData.purpose || tLoc.step1.options[0];
  const currentDuration = quizData.duration || tLoc.step2.options[1];
  const currentDeadline = quizData.deadline || tLoc.step3.options[1];
  const currentPriority = quizData.priority || tLoc.step4.options[3];

  return (
    <section id="video-production" className="w-full">
      <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12 shadow-sm border border-slate-200 relative overflow-hidden">
        {/* Верхний декоративный свет */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#0171fe]/10 via-[#3bd52b]/10 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto">
          {/* Шапка секции */}
          <div className="text-center space-y-3 sm:space-y-4 mb-8 sm:mb-12">
            <div className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 shadow-xs">
              <Film className="h-3.5 w-3.5 text-emerald-600" />
              <span>{tLoc.badge}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-[#03103b] leading-tight">
              {tLoc.titleBefore} <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-[#0171fe] to-[#3bd52b] bg-clip-text text-transparent">
                {tLoc.titleAccent}
              </span>
            </h2>

            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
              {tLoc.subtitle}
            </p>
          </div>

          {/* Центральный блок: Видео-демонстрация + 4 сценария готовности */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            {/* Левая колонка: Видео плеер / шоурил */}
            <div className="lg:col-span-7">
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200/90 shadow-2xl bg-slate-900 group aspect-video flex items-center justify-center">
                {/* Фоновое видео или постер */}
                <video
                  className="w-full h-full object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                  poster="/images/service_content_factory.webp"
                >
                  <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" type="video/mp4" />
                </video>

                {/* Брендовый оверлей плеера */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/30 pointer-events-none" />

                {/* Бейджи поверх видео */}
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 flex items-center gap-2">
                  <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[11px] font-bold tracking-wider border border-white/20">
                    <span className="w-2 h-2 rounded-full bg-[#3bd52b] animate-pulse" />
                    4K ULTRA HD • HDR
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 z-10 flex items-center justify-between text-white">
                  <div className="text-left">
                    <p className="text-xs sm:text-sm font-bold text-white drop-shadow-md">
                      {tLoc.showreelTitle}
                    </p>
                    <p className="text-[10px] sm:text-xs text-slate-300">
                      {tLoc.showreelSubtitle}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      resetQuiz();
                      setIsModalOpen(true);
                    }}
                    className="shimmer-btn text-white text-[11px] font-bold uppercase tracking-wider px-3.5 py-2 rounded-xl shadow-lg cursor-pointer"
                  >
                    {tLoc.btnCalculateShort}
                  </button>
                </div>
              </div>
            </div>

            {/* Правая колонка: 4 сценария как мы создаем видео */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-slate-50/80 rounded-2xl p-4 sm:p-5 border border-slate-200">
                <h3 className="text-sm font-bold text-[#03103b] uppercase tracking-wide mb-3 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#0171fe]" />
                  {tLoc.scenariosTitle}
                </h3>
                <ul className="space-y-2.5 text-xs text-slate-700">
                  {tLoc.scenarios.map((sc, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <div className="h-5 w-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="h-3 w-3" />
                      </div>
                      <span><strong>{sc.strong}</strong>{sc.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Главная кнопка действия */}
              <button
                onClick={() => {
                  resetQuiz();
                  setIsModalOpen(true);
                }}
                className="w-full shimmer-btn text-white font-bold text-xs sm:text-sm uppercase tracking-wider py-4 rounded-xl shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{tLoc.btnCalculate}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Интерактивное модальное окно: 5-шаговый квиз по созданию видео */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-[94vw] sm:max-w-xl bg-white border border-slate-200 text-[#03103b] shadow-2xl p-5 sm:p-7 rounded-2xl sm:rounded-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-lg sm:text-xl font-black text-[#03103b] uppercase tracking-tight text-center">
              {isSubmitted ? tLoc.modalTitleSubmitted : tLoc.modalTitle}
            </DialogTitle>
          </DialogHeader>

          {!isSubmitted ? (
            <div className="space-y-5 pt-2">
              {/* Прогресс-бар 5 шагов */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <span>{tLoc.stepLabel(quizData.step)}</span>
                  <span className="text-emerald-600 font-extrabold">{tLoc.stepCompleted(quizData.step * 20)}</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#0171fe] to-[#3bd52b] transition-all duration-300"
                    style={{ width: `${quizData.step * 20}%` }}
                  />
                </div>
              </div>

              {/* ШАГ 1: Цель видео */}
              {quizData.step === 1 && (
                <div className="space-y-3 animate-in fade-in duration-200">
                  <h4 className="text-sm sm:text-base font-bold text-[#03103b]">
                    {tLoc.step1.title}
                  </h4>
                  <div className="grid grid-cols-1 gap-2">
                    {tLoc.step1.options.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          setQuizData({ ...quizData, purpose: option });
                        }}
                        className={`p-3 rounded-xl text-xs sm:text-sm text-left font-semibold border transition-all flex items-center justify-between cursor-pointer ${
                          currentPurpose === option
                            ? 'bg-blue-50/80 border-[#0171fe] text-[#0171fe] shadow-xs'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span>{option}</span>
                        {currentPurpose === option && (
                          <CheckCircle2 className="h-4 w-4 text-[#0171fe] shrink-0" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* ШАГ 2: Длительность видео */}
              {quizData.step === 2 && (
                <div className="space-y-3 animate-in fade-in duration-200">
                  <h4 className="text-sm sm:text-base font-bold text-[#03103b]">
                    {tLoc.step2.title}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {tLoc.step2.options.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          setQuizData({ ...quizData, duration: option });
                        }}
                        className={`p-3 rounded-xl text-xs sm:text-sm text-left font-semibold border transition-all flex items-center justify-between cursor-pointer ${
                          currentDuration === option
                            ? 'bg-emerald-50/80 border-emerald-500 text-emerald-800 shadow-xs'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span>{option}</span>
                        {currentDuration === option && (
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* ШАГ 3: Срок */}
              {quizData.step === 3 && (
                <div className="space-y-3 animate-in fade-in duration-200">
                  <h4 className="text-sm sm:text-base font-bold text-[#03103b]">
                    {tLoc.step3.title}
                  </h4>
                  <div className="grid grid-cols-1 gap-2">
                    {tLoc.step3.options.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          setQuizData({ ...quizData, deadline: option });
                        }}
                        className={`p-3 rounded-xl text-xs sm:text-sm text-left font-semibold border transition-all flex items-center justify-between cursor-pointer ${
                          currentDeadline === option
                            ? 'bg-blue-50/80 border-[#0171fe] text-[#0171fe] shadow-xs'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span>{option}</span>
                        {currentDeadline === option && (
                          <CheckCircle2 className="h-4 w-4 text-[#0171fe] shrink-0" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* ШАГ 4: Самое важное */}
              {quizData.step === 4 && (
                <div className="space-y-3 animate-in fade-in duration-200">
                  <h4 className="text-sm sm:text-base font-bold text-[#03103b]">
                    {tLoc.step4.title}
                  </h4>
                  <div className="grid grid-cols-1 gap-2">
                    {tLoc.step4.options.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          setQuizData({ ...quizData, priority: option });
                        }}
                        className={`p-3 rounded-xl text-xs sm:text-sm text-left font-semibold border transition-all flex items-center justify-between cursor-pointer ${
                          currentPriority === option
                            ? 'bg-emerald-50/80 border-emerald-500 text-emerald-800 shadow-xs'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span>{option}</span>
                        {currentPriority === option && (
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* ШАГ 5: Контактный телефон */}
              {quizData.step === 5 && (
                <form onSubmit={handleSubmit} className="space-y-4 animate-in fade-in duration-200">
                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs space-y-1.5 text-slate-600">
                    <p className="font-bold text-[#03103b]">{tLoc.step5.summaryTitle}</p>
                    <p>• {tLoc.step5.summaryPurpose} <strong>{currentPurpose}</strong></p>
                    <p>• {tLoc.step5.summaryDuration} <strong>{currentDuration}</strong></p>
                    <p>• {tLoc.step5.summaryDeadline} <strong>{currentDeadline}</strong></p>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#03103b]">
                      {tLoc.step5.phoneLabel} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder={tLoc.step5.phonePlaceholder}
                      value={quizData.phone}
                      onChange={(e) => setQuizData({ ...quizData, phone: e.target.value })}
                      className="w-full h-12 px-4 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-[#03103b] focus:outline-none focus:border-[#0171fe] focus:ring-2 focus:ring-[#0171fe]/20"
                    />
                  </div>

                  <label className="flex items-start gap-2 text-[11px] text-slate-500 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={quizData.agree}
                      onChange={(e) => setQuizData({ ...quizData, agree: e.target.checked })}
                      required
                      className="mt-0.5 rounded border-slate-300 text-[#0171fe] focus:ring-[#0171fe]"
                    />
                    <span>{tLoc.step5.privacyAgree}</span>
                  </label>

                  {submitError && (
                    <p role="alert" className="text-xs font-bold text-red-600">
                      {t.contactForm.errorMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isLoading || !quizData.phone.trim()}
                    className="w-full shimmer-btn text-white font-bold text-xs uppercase tracking-wider py-4 rounded-xl shadow-lg hover:shadow-xl transition-all cursor-pointer disabled:opacity-50"
                  >
                    {isLoading ? tLoc.step5.submitting : tLoc.step5.submitBtn}
                  </button>
                </form>
              )}

              {/* Навигационные кнопки шагов */}
              {quizData.step < 5 && (
                <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                  {quizData.step > 1 ? (
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                      {tLoc.nav.prev}
                    </button>
                  ) : <div />}

                  <button
                    type="button"
                    onClick={handleNext}
                    className="shimmer-btn text-white text-xs font-bold uppercase tracking-wider px-6 py-2.5 rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer ml-auto"
                  >
                    {tLoc.nav.next}
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Экран благодарности */
            <div className="py-6 text-center space-y-4 animate-in zoom-in-95 duration-200">
              <div className="h-16 w-16 bg-emerald-50 border-2 border-emerald-300 rounded-full flex items-center justify-center mx-auto text-emerald-600 shadow-md">
                <Check className="h-8 w-8 stroke-[3]" />
              </div>

              <h3 className="text-xl font-black text-[#03103b]">
                {tLoc.success.title}
              </h3>

              <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                {tLoc.success.desc}
              </p>

              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="shimmer-btn text-white font-bold text-xs uppercase tracking-wider px-8 py-3 rounded-xl shadow-md cursor-pointer"
                >
                  {tLoc.success.closeBtn}
                </button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
