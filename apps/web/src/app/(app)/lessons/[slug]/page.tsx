'use client';

import { use, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { notFound } from 'next/navigation';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import {
  buildQuiz,
  review as srsReview,
  reviewWriting,
  useProfile,
  useProgression,
  type QuizMode,
  type QuizQuestion,
  type QuizStrategy,
  type WritingScoreSummary,
} from '@sinora-learn/core';
import {
  LESSON_BY_SLUG,
  CHARACTER_BY_ID,
  wordsByIds,
  type CharacterId,
  type Lesson,
  type Word,
} from '@sinora-learn/content';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { AppIcon, type IconName } from '@/components/ui/app-icon';
import { RiveMascotte } from '@/components/rive/RiveMascotte';
import { HanziText, SpeakButton } from '@/components/tts';
import { WritingPad } from '@/components/writing';
import { CharacterPortrait } from '@/components/characters';
import { Hero } from '@/components/visual';
import { backgroundTone, backgroundFlavor } from '@/lib/lesson-background';
import {
  ToneIdQuestionView,
  FillBlankQuestionView,
  ReorderQuestionView,
  MatchingQuestionView,
} from '@/components/quiz';
import { cn } from '@/lib/utils';

type Stage =
  | { kind: 'intro' }
  | { kind: 'flash'; index: number; revealed: boolean }
  | {
      kind: 'quiz';
      index: number;
      /** V1 only: tracked at runner level for MCQ/writing feedback. */
      selected: string | null;
      correct: boolean | null;
      writeScore: WritingScoreSummary | null;
    }
  | { kind: 'result' };

const QUIZ_COUNT = 4;

export default function LessonRunner({ params }: { params: Promise<{ slug: string }> }) {
  const router = useRouter();
  const { slug } = use(params);
  const lesson = LESSON_BY_SLUG[slug];
  if (!lesson) notFound();

  const words = useMemo(() => wordsByIds(lesson!.wordIds), [lesson]);
  const quizMode = useProfile((s) => s.quizMode);
  const quizSet = useMemo(
    () => buildLessonQuiz(words, quizMode),
    [words, quizMode],
  );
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

  /** Réception unifiée des réponses pour les types V2 (composants autonomes). */
  function handleAnswerV2(correct: boolean) {
    if (stage.kind !== 'quiz') return;
    setStage({ ...stage, selected: 'v2', correct });
    if (correct) setCorrectCount((c) => c + 1);
  }

  /** V1 path : MCQ comprehension. */
  function answerComprehension(choice: string) {
    if (stage.kind !== 'quiz') return;
    const q = quizSet[stage.index];
    if (!q || q.kind !== 'comprehension') return;
    const ok = choice === q.correct;
    setStage({ ...stage, selected: choice, correct: ok });
    if (ok) setCorrectCount((c) => c + 1);
  }

  /** V1 path : writing canvas. */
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
      <header className="mb-3 flex items-center gap-3">
        <Button variant="outline" size="icon" onClick={() => router.back()} aria-label="Quitter">
          <X size={18} />
        </Button>
        <div className="flex-1">
          <Progress value={progressValue} max={total} tone="primary" />
        </div>
      </header>

      {stage.kind !== 'intro' && stage.kind !== 'result' && lesson!.mission && (
        <MissionBanner mission={lesson!.mission} />
      )}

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
            onAnswerMcq={answerComprehension}
            onAnswerWriting={answerWriting}
            onAnswerV2={handleAnswerV2}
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

/**
 * Construit le set de questions du quiz selon le mode utilisateur.
 *
 * - 'comprehension' / 'writing' / 'mixed' → comportement V1 (QCM + tracing)
 * - 'mixed-v2' → moteur quiz V2 (tone-id, fill-blank, reorder, matching + QCM)
 */
function buildLessonQuiz(words: Word[], mode: QuizMode): QuizQuestion[] {
  if (words.length < 3) return [];

  const strategy: QuizStrategy = (() => {
    switch (mode) {
      case 'comprehension':
        return 'comprehension';
      case 'writing':
        return 'writing';
      case 'mixed':
        // V1 mixed : on garde le comportement historique (QCM + writing).
        // L'engine ne propose pas ce sous-mode, on hack en demandant
        // writing puis on comble par comprehension.
        return 'writing';
      case 'mixed-v2':
        return 'mixed';
    }
  })();

  return buildQuiz({ words, count: QUIZ_COUNT, strategy });
}

function MissionBanner({ mission }: { mission: string }) {
  return (
    <div className="mb-3 flex items-start gap-3 rounded-lg border border-primary/30 bg-primary/5 px-3 py-2">
      <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
        !
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-primary">Mission</p>
        <p className="text-sm font-medium text-foreground">{mission}</p>
      </div>
    </div>
  );
}

function IntroStage({
  lesson,
  wordCount,
  onStart,
}: {
  lesson: Lesson;
  wordCount: number;
  onStart: () => void;
}) {
  const companionId = (lesson.companionId ?? 'mei') as CharacterId;
  const companion = CHARACTER_BY_ID[companionId];
  const tone = backgroundTone(lesson.background);
  const decorFlavor = backgroundFlavor(lesson.background);

  return (
    <div className="flex flex-1 flex-col justify-between gap-5 pt-2">
      <div className="flex flex-col gap-4">
        <Hero
          eyebrow={lesson.mission ? 'Mission' : 'Lecon'}
          title={lesson.title}
          subtitle={lesson.mission ?? lesson.subtitle}
          tone={tone}
          slot={
            companion ? (
              <CharacterPortrait character={companion} size={92} animated mood="happy" />
            ) : (
              <RiveMascotte mood="happy" size={88} withShadow={false} />
            )
          }
        >
          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-primary-foreground/85">
            <span>{wordCount} mots</span>
            <span aria-hidden>·</span>
            <span>+{lesson.xpReward} XP</span>
            {companion && (
              <>
                <span aria-hidden>·</span>
                <span>avec {companion.name.translation}</span>
              </>
            )}
          </div>
        </Hero>

        {lesson.sceneIntro && (
          <Card className="border-l-4 border-l-primary bg-muted/30 p-5">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-primary">
              Scene
            </p>
            <p className="mt-2 text-base leading-relaxed text-foreground">
              {lesson.sceneIntro}
            </p>
            {decorFlavor && (
              <p className="mt-2 text-xs italic text-muted-foreground">{decorFlavor}</p>
            )}
          </Card>
        )}

        <Card className="p-4">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Brief
          </p>
          <div className="mt-2 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <AppIcon name={lesson.icon as IconName} size={18} />
            </span>
            <p className="flex-1 text-sm text-foreground">{lesson.description}</p>
          </div>
        </Card>
      </div>
      <Button size="lg" block onClick={onStart}>
        Entrer dans la scene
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

function QuizStage({
  question,
  selected,
  correct,
  writeScore,
  onAnswerMcq,
  onAnswerWriting,
  onAnswerV2,
  onContinue,
}: {
  question: QuizQuestion;
  selected: string | null;
  correct: boolean | null;
  writeScore: WritingScoreSummary | null;
  onAnswerMcq: (choice: string) => void;
  onAnswerWriting: (summary: WritingScoreSummary) => void;
  onAnswerV2: (correct: boolean) => void;
  onContinue: () => void;
}) {
  // Dispatch V2 modules — composants autonomes qui gèrent leur état.
  if (question.kind === 'tone-id') {
    return (
      <ToneIdQuestionView
        question={question}
        onAnswer={(_, ok) => onAnswerV2(ok)}
        onContinue={onContinue}
      />
    );
  }
  if (question.kind === 'fill-blank') {
    return (
      <FillBlankQuestionView
        question={question}
        onAnswer={(_, ok) => onAnswerV2(ok)}
        onContinue={onContinue}
      />
    );
  }
  if (question.kind === 'reorder') {
    return (
      <ReorderQuestionView
        question={question}
        onAnswer={(_, ok) => onAnswerV2(ok)}
        onContinue={onContinue}
      />
    );
  }
  if (question.kind === 'matching') {
    return (
      <MatchingQuestionView
        question={question}
        onAnswer={(_, ok) => onAnswerV2(ok)}
        onContinue={onContinue}
      />
    );
  }

  // V1 paths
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

  // comprehension (default)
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
  lesson: Lesson;
  correctCount: number;
  quizTotal: number;
  onClose: () => void;
}) {
  const bonus = Math.round((correctCount / Math.max(quizTotal, 1)) * 10);
  const total = lesson.xpReward + bonus;
  const accuracy = quizTotal > 0 ? Math.round((correctCount / quizTotal) * 100) : 100;
  const companionId = (lesson.companionId ?? 'mei') as CharacterId;
  const companion = CHARACTER_BY_ID[companionId];
  const message =
    accuracy >= 90
      ? 'Tu as roule cette scene. Bien joue.'
      : accuracy >= 60
        ? 'Tres bien. Quelques mots a retravailler.'
        : 'Pas mal pour une premiere passe. On reviendra dessus.';

  return (
    <div className="flex flex-1 flex-col gap-5 pt-2">
      <Hero
        eyebrow="Scene terminee"
        title={`+${total} XP`}
        subtitle={message}
        tone="primary"
        slot={
          companion ? (
            <CharacterPortrait character={companion} size={92} animated mood="proud" />
          ) : (
            <RiveMascotte mood="cheer" size={88} withShadow={false} />
          )
        }
      >
        <div className="mt-3 flex flex-wrap gap-2 text-xs text-primary-foreground/85">
          <span className="rounded-full bg-white/15 px-3 py-1 font-semibold">
            base {lesson.xpReward} XP
          </span>
          {bonus > 0 && (
            <span className="rounded-full bg-white/15 px-3 py-1 font-semibold">
              +{bonus} precision
            </span>
          )}
          {quizTotal > 0 && (
            <span className="rounded-full bg-white/15 px-3 py-1 font-semibold">
              {accuracy}% reussite
            </span>
          )}
        </div>
      </Hero>

      {lesson.mission && (
        <Card className="border-l-4 border-l-success bg-success/5 p-4">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-success">
            Mission validee
          </p>
          <p className="mt-1 text-sm font-medium text-foreground">{lesson.mission}</p>
        </Card>
      )}

      {quizTotal > 0 && (
        <Card className="p-4">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Detail quiz
          </p>
          <p className="mt-1 text-sm text-foreground">
            {correctCount} / {quizTotal} bonnes reponses
          </p>
          <div className="mt-2 h-2 overflow-hidden rounded-pill bg-muted">
            <div
              className="h-full bg-gradient-to-r from-primary to-accent"
              style={{ width: `${accuracy}%` }}
            />
          </div>
        </Card>
      )}

      <Button size="lg" block onClick={onClose}>
        Retour a l&apos;accueil
      </Button>
    </div>
  );
}
