'use client';

import { use, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { notFound } from 'next/navigation';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import {
  review as srsReview,
  reviewWriting,
  useProfile,
  useProgression,
  type QuizMode,
  type WritingScoreSummary,
} from '@sinora-learn/core';
import { HSK1_BY_HANZI, LESSON_BY_SLUG, wordsByIds, type Word } from '@sinora-learn/content';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { AppIcon, type IconName } from '@/components/ui/app-icon';
import { RiveMascotte } from '@/components/rive/RiveMascotte';
import { HanziText, SpeakButton } from '@/components/tts';
import { WritingPad } from '@/components/writing';
import { cn } from '@/lib/utils';

type Stage =
  | { kind: 'intro' }
  | { kind: 'flash'; index: number; revealed: boolean }
  | { kind: 'quiz'; index: number; selected: string | null; correct: boolean | null; writeScore: WritingScoreSummary | null }
  | { kind: 'result' };

type QuizQuestion =
  | {
      kind: 'comprehension';
      prompt: string;
      promptHanzi: string;
      promptPinyin: string;
      options: string[];
      correct: string;
    }
  | {
      kind: 'writing';
      prompt: string;
      character: string;
      pinyin: string;
      meaning: string;
    };

export default function LessonRunner({ params }: { params: Promise<{ slug: string }> }) {
  const router = useRouter();
  const { slug } = use(params);
  const lesson = LESSON_BY_SLUG[slug];
  if (!lesson) notFound();

  const words = useMemo(() => wordsByIds(lesson!.wordIds), [lesson]);
  const quizMode = useProfile((s) => s.quizMode);
  const quizSet = useMemo(() => buildQuiz(words, quizMode), [words, quizMode]);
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
    } else if (quizSet.length > 0) {
      setStage({ kind: 'quiz', index: 0, selected: null, correct: null, writeScore: null });
    } else {
      setStage({ kind: 'result' });
    }
  }

  function answerQuiz(choice: string) {
    if (stage.kind !== 'quiz') return;
    const q = quizSet[stage.index];
    if (!q || q.kind !== 'comprehension') return;
    const ok = choice === q.correct;
    setStage({ ...stage, selected: choice, correct: ok });
    if (ok) setCorrectCount((c) => c + 1);
  }

  async function answerWriting(summary: WritingScoreSummary) {
    if (stage.kind !== 'quiz') return;
    const q = quizSet[stage.index];
    if (!q || q.kind !== 'writing') return;
    setStage({ ...stage, writeScore: summary, correct: summary.score >= 50 });
    if (summary.score >= 50) setCorrectCount((c) => c + 1);
    await reviewWriting(q.character, { score: summary.score });
  }

  function nextAfterQuiz() {
    if (stage.kind !== 'quiz') return;
    const nextIndex = stage.index + 1;
    if (nextIndex < quizSet.length) {
      setStage({ kind: 'quiz', index: nextIndex, selected: null, correct: null, writeScore: null });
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
    <div className="mx-auto flex min-h-[100dvh] w-full max-w-xl flex-col px-5 pt-[calc(var(--safe-top)+1rem)] pb-[calc(var(--safe-bottom)+1.25rem)] md:px-0 md:py-10">
      <header className="mb-4 flex items-center gap-3">
        <Button variant="outline" size="icon" onClick={() => router.back()} aria-label="Quitter">
          <X size={18} />
        </Button>
        <div className="flex-1">
          <Progress value={progressValue} max={total} tone="primary" />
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
            writeScore={stage.writeScore}
            onAnswerMcq={answerQuiz}
            onAnswerWriting={answerWriting}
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
  lesson: { title: string; subtitle: string; icon: string; description: string; xpReward: number };
  wordCount: number;
  onStart: () => void;
}) {
  return (
    <div className="flex flex-1 flex-col justify-between gap-6 pt-6">
      <div className="flex flex-col items-center gap-5 text-center">
        <RiveMascotte mood="happy" size={160} />
        <div className="flex flex-col items-center gap-2">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <AppIcon name={lesson.icon as IconName} size={28} />
          </span>
          <h1 className="display-text text-3xl font-bold text-foreground">{lesson.title}</h1>
          <p className="text-sm text-muted-foreground">{lesson.subtitle}</p>
        </div>
        <p className="text-base text-foreground">{lesson.description}</p>
        <p className="text-sm text-muted-foreground">
          {wordCount} mots à découvrir · {lesson.xpReward} XP en jeu
        </p>
      </div>
      <Button size="lg" block onClick={onStart}>
        Commencer
      </Button>
    </div>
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
  return (
    <div className="flex flex-1 flex-col justify-between gap-5">
      <Card className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
        <HanziText
          text={word.hanzi}
          as="p"
          className="text-6xl font-bold text-foreground sm:text-7xl"
        />
        <p className="mt-3 text-2xl text-primary">{word.pinyin}</p>
        <div className="mt-4 flex items-center justify-center gap-2">
          <SpeakButton text={word.hanzi} />
          <SpeakButton text={word.hanzi} slow size="sm" variant="outline" label="0.5×" />
        </div>

        {revealed && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-8 w-full"
          >
            <p className="text-base font-semibold text-foreground">{word.translation}</p>
            {word.example && (
              <div className="mt-4 rounded-lg bg-muted p-4 text-left">
                <HanziText
                  text={word.example.hanzi}
                  as="p"
                  className="break-words text-base text-foreground"
                />
                <p className="text-sm text-primary">{word.example.pinyin}</p>
                <p className="mt-1 text-xs text-muted-foreground">{word.example.translation}</p>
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
        <div className="grid grid-cols-3 gap-2">
          <Button variant="outline" block onClick={() => onGrade('again')}>
            À revoir
          </Button>
          <Button variant="accent" block onClick={() => onGrade('good')}>
            Je sais
          </Button>
          <Button variant="default" block onClick={() => onGrade('easy')}>
            Facile
          </Button>
        </div>
      )}
    </div>
  );
}

/**
 * Construit le set de questions du quiz selon le mode utilisateur.
 *
 *  - 'comprehension' : QCM traduction sur des mots tirés au hasard
 *  - 'writing'       : tracer chaque caractère HSK1 mono-hanzi de la leçon ;
 *                      si aucun ne qualifie, retombe sur QCM
 *  - 'mixed'         : alterne, priorité au type qui qualifie
 *
 * Une question d'écriture ne peut être posée que sur un mot dont le hanzi
 * est un caractère unique et présent dans `HSK1_BY_HANZI`. Les autres
 * tombent en QCM traduction.
 */
function buildQuiz(words: Word[], mode: QuizMode): QuizQuestion[] {
  if (words.length < 3) return [];

  const writable = words.filter(
    (w) => Array.from(w.hanzi).length === 1 && HSK1_BY_HANZI[w.hanzi],
  );

  const buildMcq = (correct: Word): QuizQuestion => {
    const distractors = words
      .filter((w) => w.id !== correct.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map((w) => w.translation);
    const options = [correct.translation, ...distractors].sort(() => Math.random() - 0.5);
    return {
      kind: 'comprehension',
      prompt: 'Que signifie',
      promptHanzi: correct.hanzi,
      promptPinyin: correct.pinyin,
      options,
      correct: correct.translation,
    };
  };

  const buildWriting = (w: Word): QuizQuestion => ({
    kind: 'writing',
    prompt: 'Écris ce caractère',
    character: w.hanzi,
    pinyin: w.pinyin,
    meaning: w.translation,
  });

  // Tire au hasard 4 mots de la leçon pour le quiz.
  const sample = words.slice().sort(() => Math.random() - 0.5).slice(0, Math.min(4, words.length));

  if (mode === 'comprehension') {
    return sample.map((w) => buildMcq(w));
  }

  if (mode === 'writing') {
    if (writable.length === 0) return sample.map(buildMcq);
    return sample.map((w) =>
      Array.from(w.hanzi).length === 1 && HSK1_BY_HANZI[w.hanzi] ? buildWriting(w) : buildMcq(w),
    );
  }

  // mixed : alterne, en privilégiant writing quand qualifie
  return sample.map((w, i) => {
    const canWrite = Array.from(w.hanzi).length === 1 && HSK1_BY_HANZI[w.hanzi];
    const useWriting = canWrite && i % 2 === 0;
    return useWriting ? buildWriting(w) : buildMcq(w);
  });
}

function QuizStage({
  question,
  selected,
  correct,
  writeScore,
  onAnswerMcq,
  onAnswerWriting,
  onContinue,
}: {
  question: QuizQuestion;
  selected: string | null;
  correct: boolean | null;
  writeScore: WritingScoreSummary | null;
  onAnswerMcq: (choice: string) => void;
  onAnswerWriting: (summary: WritingScoreSummary) => void;
  onContinue: () => void;
}) {
  if (question.kind === 'writing') {
    return (
      <div className="flex flex-1 flex-col justify-between gap-5">
        <div className="flex flex-col gap-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            {question.prompt}
          </p>
          <Card className="px-6 py-6 text-center">
            <p className="text-base text-muted-foreground">{question.meaning}</p>
            <p className="mt-1 text-2xl text-primary">{question.pinyin}</p>
            <SpeakButton text={question.character} className="mt-3" size="sm" variant="outline" label="Écouter" />
          </Card>
          <WritingPad character={question.character} onScore={onAnswerWriting} />
        </div>
        <Button size="lg" block disabled={!writeScore} onClick={onContinue}>
          Continuer
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col justify-between gap-5">
      <div className="flex flex-col gap-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          {question.prompt}
        </p>
        <Card className="px-6 py-10 text-center">
          <HanziText
            text={question.promptHanzi}
            as="p"
            className="text-5xl font-bold text-foreground sm:text-6xl"
          />
          <p className="mt-2 text-xl text-primary">{question.promptPinyin}</p>
        </Card>
        <div className="flex flex-col gap-2">
          {question.options.map((opt) => {
            const isPicked = selected === opt;
            const isRight = correct !== null && opt === question.correct;
            const isWrong = isPicked && correct === false;
            return (
              <button
                key={opt}
                type="button"
                disabled={selected !== null}
                onClick={() => onAnswerMcq(opt)}
                className={cn(
                  'rounded-lg border bg-card px-4 py-4 text-left text-base font-medium transition-colors',
                  isRight && 'border-success/60 bg-success/10 text-success',
                  isWrong && 'border-destructive/60 bg-destructive/10 text-destructive',
                  !isRight && !isWrong && 'border-border text-foreground hover:bg-muted',
                )}
              >
                <span className="break-words">{opt}</span>
              </button>
            );
          })}
        </div>
      </div>
      <Button size="lg" block disabled={selected === null} onClick={onContinue}>
        Continuer
      </Button>
    </div>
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
    <div className="flex flex-1 flex-col justify-between gap-6 pt-4">
      <div className="flex flex-col items-center gap-5 text-center">
        <RiveMascotte mood="cheer" size={200} />
        <div className="flex flex-col gap-2">
          <h2 className="display-text text-3xl font-bold text-foreground">Bien joué.</h2>
          <p className="text-base text-muted-foreground">
            Tu as terminé <span className="font-semibold text-foreground">{lesson.title}</span>.
          </p>
        </div>
        <Card className="w-full bg-accent text-accent-foreground">
          <div className="p-5 text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent-foreground/80">
              XP gagnés
            </p>
            <p className="display-text mt-1 text-4xl font-bold">+{total}</p>
            <p className="mt-1 text-xs text-accent-foreground/80">
              base {lesson.xpReward} + bonus précision {bonus}
            </p>
          </div>
        </Card>
        {quizTotal > 0 && (
          <p className="text-sm text-muted-foreground">
            Quiz : {correctCount} / {quizTotal} bonnes réponses
          </p>
        )}
      </div>
      <Button size="lg" block onClick={onClose}>
        Retour à l&apos;accueil
      </Button>
    </div>
  );
}
