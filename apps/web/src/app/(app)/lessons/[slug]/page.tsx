'use client';

import { use, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { notFound } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Volume2, X } from 'lucide-react';
import {
  isSpeechAvailable,
  review as srsReview,
  speak,
  speakSlow,
  useProgression,
} from '@sinora-learn/core';
import { LESSON_BY_SLUG, wordsByIds, type Word } from '@sinora-learn/content';
import { Button, Card, HStack, Mascot, ProgressBar, VStack } from '@sinora-learn/ui';

type Stage =
  | { kind: 'intro' }
  | { kind: 'flash'; index: number; revealed: boolean }
  | { kind: 'quiz'; index: number; selected: string | null; correct: boolean | null }
  | { kind: 'result' };

export default function LessonRunner({ params }: { params: Promise<{ slug: string }> }) {
  const router = useRouter();
  const { slug } = use(params);
  const lesson = LESSON_BY_SLUG[slug];
  if (!lesson) notFound();

  const words = useMemo(() => wordsByIds(lesson!.wordIds), [lesson]);
  const quizSet = useMemo(() => buildQuiz(words), [words]);
  const [stage, setStage] = useState<Stage>({ kind: 'intro' });
  const [correctCount, setCorrectCount] = useState(0);
  const markLessonDone = useProgression((s) => s.markLessonDone);

  const total = words.length + quizSet.length;
  const progressValue = stageToProgress(stage, words.length);

  async function gradeWord(word: Word, grade: 'again' | 'good' | 'easy') {
    await srsReview(word.id, grade);
  }

  function startLesson() {
    setStage({ kind: 'flash', index: 0, revealed: false });
  }

  async function nextAfterFlash(grade: 'again' | 'good' | 'easy') {
    if (stage.kind !== 'flash') return;
    const word = words[stage.index];
    if (word) await gradeWord(word, grade);
    const nextIndex = stage.index + 1;
    if (nextIndex < words.length) {
      setStage({ kind: 'flash', index: nextIndex, revealed: false });
    } else {
      setStage({ kind: 'quiz', index: 0, selected: null, correct: null });
    }
  }

  function answerQuiz(choice: string) {
    if (stage.kind !== 'quiz') return;
    const q = quizSet[stage.index];
    if (!q) return;
    const ok = choice === q.correct;
    setStage({ ...stage, selected: choice, correct: ok });
    if (ok) setCorrectCount((c) => c + 1);
  }

  function nextAfterQuiz() {
    if (stage.kind !== 'quiz') return;
    const nextIndex = stage.index + 1;
    if (nextIndex < quizSet.length) {
      setStage({ kind: 'quiz', index: nextIndex, selected: null, correct: null });
    } else {
      setStage({ kind: 'result' });
    }
  }

  useEffect(() => {
    if (stage.kind !== 'result') return;
    const bonus = Math.round((correctCount / Math.max(quizSet.length, 1)) * 10);
    void markLessonDone(lesson!.id, lesson!.xpReward + bonus);
  }, [stage.kind, correctCount, lesson, markLessonDone, quizSet.length]);

  return (
    <div className="flex min-h-[100dvh] flex-col px-5 pt-[calc(var(--safe-top)+1rem)] pb-[calc(var(--safe-bottom)+1.25rem)]">
      <header className="mb-4 flex items-center gap-3">
        <button
          type="button"
          onClick={() => router.back()}
          aria-label="fermer"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink-600 ring-1 ring-ink-200"
        >
          <X size={18} />
        </button>
        <div className="flex-1">
          <ProgressBar value={progressValue} max={total} tone="brand" />
        </div>
      </header>

      <motion.div
        key={stageKey(stage)}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        className="flex flex-1 flex-col"
      >
          {stage.kind === 'intro' && (
            <IntroStage lesson={lesson!} onStart={startLesson} wordCount={words.length} />
          )}
          {stage.kind === 'flash' && words[stage.index] && (
            <FlashStage
              word={words[stage.index]!}
              revealed={stage.revealed}
              onReveal={() => setStage({ ...stage, revealed: true })}
              onGrade={nextAfterFlash}
            />
          )}
          {stage.kind === 'quiz' && quizSet[stage.index] && (
            <QuizStage
              question={quizSet[stage.index]!}
              selected={stage.selected}
              correct={stage.correct}
              onAnswer={answerQuiz}
              onContinue={nextAfterQuiz}
            />
          )}
          {stage.kind === 'result' && (
            <ResultStage
              lesson={lesson!}
              correctCount={correctCount}
              quizTotal={quizSet.length}
              onClose={() => router.push('/home')}
            />
          )}
      </motion.div>
    </div>
  );
}

function stageKey(stage: Stage): string {
  if (stage.kind === 'flash') return `flash-${stage.index}-${stage.revealed}`;
  if (stage.kind === 'quiz') return `quiz-${stage.index}-${stage.selected ?? 'none'}`;
  return stage.kind;
}

function stageToProgress(stage: Stage, wordsLen: number): number {
  if (stage.kind === 'intro') return 0;
  if (stage.kind === 'flash') return stage.index + (stage.revealed ? 0.5 : 0);
  if (stage.kind === 'quiz') return wordsLen + stage.index + (stage.selected ? 0.5 : 0);
  return wordsLen + wordsLen;
}

function IntroStage({
  lesson,
  wordCount,
  onStart,
}: {
  lesson: { title: string; subtitle: string; emoji: string; description: string; xpReward: number };
  wordCount: number;
  onStart: () => void;
}) {
  return (
    <VStack gap={6} className="flex-1 justify-between pt-6">
      <VStack gap={5} className="text-center">
        <div className="flex justify-center">
          <Mascot mood="happy" size={160} />
        </div>
        <VStack gap={2}>
          <span className="text-5xl">{lesson.emoji}</span>
          <h1 className="display-text text-3xl font-bold text-ink-900">{lesson.title}</h1>
          <p className="text-sm text-ink-500">{lesson.subtitle}</p>
        </VStack>
        <p className="text-base text-ink-700">{lesson.description}</p>
        <p className="text-sm text-ink-500">
          {wordCount} mots à découvrir · {lesson.xpReward} XP en jeu
        </p>
      </VStack>
      <Button size="lg" block onClick={onStart}>
        Commencer
      </Button>
    </VStack>
  );
}

function FlashStage({
  word,
  revealed,
  onReveal,
  onGrade,
}: {
  word: Word;
  revealed: boolean;
  onReveal: () => void;
  onGrade: (grade: 'again' | 'good' | 'easy') => void;
}) {
  const speechOk = isSpeechAvailable();

  return (
    <VStack gap={5} className="flex-1 justify-between">
      <Card padded className="flex flex-1 flex-col items-center justify-center text-center !py-12">
        <button
          type="button"
          onClick={() => speechOk && speak(word.hanzi)}
          className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand-600 ring-1 ring-brand-200"
          aria-label="écouter"
          style={{ position: 'relative' }}
        />
        <VStack gap={3}>
          <p className="hanzi-text text-7xl font-bold text-ink-900">{word.hanzi}</p>
          <p className="text-2xl text-brand-600">{word.pinyin}</p>
          <HStack className="justify-center" gap={2}>
            <button
              type="button"
              onClick={() => speechOk && speak(word.hanzi)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 text-brand-600 ring-1 ring-brand-200"
              aria-label="écouter à vitesse normale"
            >
              <Volume2 size={16} />
            </button>
            <button
              type="button"
              onClick={() => speechOk && speakSlow(word.hanzi)}
              className="inline-flex h-9 items-center justify-center rounded-full bg-brand-50 px-3 text-xs font-semibold text-brand-700 ring-1 ring-brand-200"
              aria-label="écouter au ralenti"
            >
              0.5×
            </button>
          </HStack>
        </VStack>

        {revealed && (
          <motion.div
            key="reveal"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-8 w-full"
          >
            <p className="text-base text-ink-700">
              <span className="font-semibold">{word.translation}</span>
            </p>
            {word.example && (
              <div className="mt-4 rounded-xl bg-ink-50 p-3 text-left">
                <p className="hanzi-text text-base text-ink-800">{word.example.hanzi}</p>
                <p className="text-sm text-brand-600">{word.example.pinyin}</p>
                <p className="mt-1 text-xs text-ink-500">{word.example.translation}</p>
              </div>
            )}
          </motion.div>
        )}
      </Card>

      {!revealed ? (
        <Button size="lg" block onClick={onReveal}>
          Montrer la traduction
        </Button>
      ) : (
        <HStack gap={2}>
          <Button variant="secondary" block onClick={() => onGrade('again')}>
            À revoir
          </Button>
          <Button variant="jade" block onClick={() => onGrade('good')}>
            Je sais
          </Button>
          <Button variant="gold" block onClick={() => onGrade('easy')}>
            Facile
          </Button>
        </HStack>
      )}
    </VStack>
  );
}

interface QuizQuestion {
  prompt: string;
  promptHanzi: string;
  promptPinyin: string;
  options: string[];
  correct: string;
}

function buildQuiz(words: Word[]): QuizQuestion[] {
  if (words.length < 3) return [];
  const pickIdx = words
    .map((_, i) => i)
    .sort(() => Math.random() - 0.5)
    .slice(0, Math.min(4, words.length));
  return pickIdx.map((i) => {
    const correct = words[i]!;
    const distractors = words
      .filter((_, j) => j !== i)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map((w) => w.translation);
    const options = [correct.translation, ...distractors].sort(() => Math.random() - 0.5);
    return {
      prompt: `Que signifie…`,
      promptHanzi: correct.hanzi,
      promptPinyin: correct.pinyin,
      options,
      correct: correct.translation,
    };
  });
}

function QuizStage({
  question,
  selected,
  correct,
  onAnswer,
  onContinue,
}: {
  question: QuizQuestion;
  selected: string | null;
  correct: boolean | null;
  onAnswer: (choice: string) => void;
  onContinue: () => void;
}) {
  return (
    <VStack gap={5} className="flex-1 justify-between">
      <VStack gap={5}>
        <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
          {question.prompt}
        </p>
        <Card padded className="text-center !py-10">
          <p className="hanzi-text text-6xl font-bold text-ink-900">{question.promptHanzi}</p>
          <p className="mt-2 text-xl text-brand-600">{question.promptPinyin}</p>
        </Card>
        <VStack gap={2}>
          {question.options.map((opt) => {
            const isPicked = selected === opt;
            const isRight = correct !== null && opt === question.correct;
            const isWrong = isPicked && correct === false;
            return (
              <button
                key={opt}
                type="button"
                disabled={selected !== null}
                onClick={() => onAnswer(opt)}
                className={`rounded-card bg-white px-4 py-4 text-left text-base font-medium ring-1 transition ${
                  isRight
                    ? 'bg-jade-50 text-jade-800 ring-jade-400'
                    : isWrong
                      ? 'bg-brand-50 text-brand-800 ring-brand-400'
                      : 'text-ink-800 ring-ink-200 hover:bg-ink-50'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </VStack>
      </VStack>
      <Button size="lg" block disabled={selected === null} onClick={onContinue}>
        Continuer
      </Button>
    </VStack>
  );
}

function ResultStage({
  lesson,
  correctCount,
  quizTotal,
  onClose,
}: {
  lesson: { title: string; xpReward: number };
  correctCount: number;
  quizTotal: number;
  onClose: () => void;
}) {
  const bonus = Math.round((correctCount / Math.max(quizTotal, 1)) * 10);
  const total = lesson.xpReward + bonus;
  return (
    <VStack gap={6} className="flex-1 justify-between pt-4">
      <VStack gap={5} className="text-center">
        <div className="flex justify-center">
          <Mascot mood="cheer" size={200} />
        </div>
        <VStack gap={2}>
          <h2 className="display-text text-3xl font-bold text-ink-900">Bien joué.</h2>
          <p className="text-base text-ink-600">
            Tu as terminé <span className="font-semibold">{lesson.title}</span>.
          </p>
        </VStack>
        <Card tone="gold" className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-ink-900/70">
            XP gagnés
          </p>
          <p className="display-text text-4xl font-bold text-ink-900">+{total}</p>
          <p className="mt-1 text-xs text-ink-800/80">
            base {lesson.xpReward} + bonus précision {bonus}
          </p>
        </Card>
        {quizTotal > 0 && (
          <p className="text-sm text-ink-500">
            Quiz : {correctCount} / {quizTotal} bonnes réponses
          </p>
        )}
      </VStack>
      <Button size="lg" block onClick={onClose}>
        Retour à l'accueil
      </Button>
    </VStack>
  );
}
