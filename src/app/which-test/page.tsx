import { ModuleShell, Step } from "@/components/learning/ModuleShell";
import { TestChooser } from "@/components/modules/which-test/TestChooser";
import { Callout } from "@/components/ui/Callout";
import { MODULES } from "@/content/modules";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Which Test, When?" };
const meta = MODULES.find((m) => m.slug === "which-test")!;

/** Every procedure that appears in QDA2 analysis plans, grouped by the job it does. */
const MAP: Array<{ job: string; tests: Array<{ name: string; asks: string; status: "core" | "check" | "extra" }> }> = [
  {
    job: "Associations between categories",
    tests: [
      { name: "Pearson χ²", asks: "Is the association in the crosstab larger than sampling error?", status: "core" },
      { name: "Cramér's V / φ", asks: "How strong is the association (0-1)?", status: "core" },
      { name: "Expected counts", asks: "Is χ² trustworthy? (≤ 20% of cells below 5, none below 1)", status: "check" },
    ],
  },
  {
    job: "Building the principal component",
    tests: [
      { name: "Communalities", asks: "How much of each item's variance does PC1 keep? (course cutoff .25)", status: "core" },
      { name: "% of variance (PC1)", asks: "How much of the items' total variance does PC1 keep? (≥ 33%, ideally > 50%)", status: "core" },
      { name: "Component loadings", asks: "How does each item relate to PC1, and in which direction?", status: "core" },
      { name: "KMO", asks: "Are the correlations strong enough to summarise? (≥ .5 minimum, ≥ .7 good)", status: "extra" },
      { name: "Bartlett's test of sphericity", asks: "Are the items correlated at all (not an identity matrix)?", status: "extra" },
    ],
  },
  {
    job: "Comparing group means (ANOVA)",
    tests: [
      { name: "Levene's test", asks: "Can the group variances be treated as equal? It chooses the tests below.", status: "check" },
      { name: "F test", asks: "Is at least one group mean different? (equal variances)", status: "core" },
      { name: "Welch / Brown-Forsythe", asks: "The same question when variances differ: replaces F.", status: "core" },
      { name: "Tukey HSD", asks: "Which pairs of groups differ? (equal variances)", status: "core" },
      { name: "Games-Howell / Tamhane's T2", asks: "Which pairs differ when variances differ: replaces Tukey.", status: "core" },
      { name: "η² (eta squared)", asks: "What share of the score's variance lies between the groups?", status: "core" },
    ],
  },
];

const STATUS: Record<"core" | "check" | "extra", { label: string; cls: string }> = {
  core: { label: "Required", cls: "bg-accent-soft text-ink" },
  check: { label: "Assumption check", cls: "bg-warn-soft text-ink" },
  extra: { label: "Optional, beyond the course", cls: "bg-surface-3 text-muted" },
};

const QUIZ = [
  {
    question: "Levene's test gives Sig. = .002 in your ANOVA. Which pair of tests do you report?",
    choices: ["F test + Tukey", "Welch + Games-Howell", "Welch + Tukey"],
    correct: 1,
    why: "Unequal variances (p < .05) affect both the overall test and the pairwise comparisons. Welch replaces F, Games-Howell (or Tamhane's T2) replaces Tukey.",
  },
  {
    question: "Bartlett's test of sphericity is significant (p < .001). What follows?",
    choices: ["The items form exactly one component", "The items are correlated enough to make PCA meaningful at all", "PC1 explains more than 50% of the variance"],
    correct: 1,
    why: "Bartlett only rejects the idea that the items are uncorrelated. With survey sample sizes it is almost always significant. It does not tell you how many components to keep.",
  },
  {
    question: "KMO = .56. How do you describe it?",
    choices: ["Excellent", "Acceptable but weak: the items share relatively little", "The PCA is invalid and must be dropped"],
    correct: 1,
    why: "On Kaiser's scale .5-.6 is 'miserable' but above the .5 minimum. Explain why the items still belong together, and check communalities and loadings.",
  },
  {
    question: "Welch's ANOVA is significant. Can you now say that the 'left' and 'right' groups differ?",
    choices: ["Yes, the overall test covers every pair", "No, only the post hoc table tests specific pairs"],
    correct: 1,
    why: "The overall test says that at least one mean differs. Which pairs differ is answered by Games-Howell (or Tukey with equal variances).",
  },
  {
    question: "Levene's Sig. = .052. Which post hoc test do you use?",
    choices: ["Tukey", "Games-Howell", "Neither: the result is invalid"],
    correct: 0,
    why: "Equal variances are not rejected at the .05 level, so the classic F test and Tukey apply. Reporting Welch as a robustness check is fine.",
  },
  {
    question: "Your 2×3 crosstab has two cells with expected count below 5 (of 6). What do you do?",
    choices: ["Nothing, χ² is still fine", "Combine categories in a substantively meaningful way and rerun", "Report Cramér's V instead of χ²"],
    correct: 1,
    why: "33% of cells are below 5, above the 20% rule. Merge adjacent categories that make sense together, keeping at least three outcome categories where the assignment requires it.",
  },
] as const;

export default function WhichTestPage() {
  return (
    <ModuleShell
      meta={meta}
      lede={
        <p className="font-serif text-2xl text-ink">
          Levene, Welch, Tukey, Games-Howell, KMO, Bartlett: what each one answers, and which to use when.
        </p>
      }
    >
      <Step
        kind="understand"
        id="understand"
        title="Every test answers one question"
        intro="Most confusion comes from mixing up three kinds of procedures: the tests that answer your research question, the checks that tell you which test to use, and optional diagnostics. Sort each procedure into its job first."
      >
        <div className="space-y-6">
          {MAP.map((g) => (
            <div key={g.job} className="rounded-xl border border-line bg-surface">
              <h3 className="border-b border-line px-5 py-3 font-semibold text-ink">{g.job}</h3>
              <ul className="divide-y divide-line">
                {g.tests.map((t) => (
                  <li key={t.name} className="grid gap-2 px-5 py-3 text-sm sm:grid-cols-[13rem_1fr_auto] sm:items-center sm:gap-4">
                    <span className="font-medium text-ink">{t.name}</span>
                    <span className="text-muted">{t.asks}</span>
                    <span className={`w-fit rounded-full px-2.5 py-0.5 text-xs ${STATUS[t.status].cls}`}>{STATUS[t.status].label}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <Callout tone="key" title="The rule that settles most questions">
            <strong>Levene’s test is not your result.</strong> It only decides which tests you read next. Equal variances
            (Sig. ≥ .05): F test + Tukey. Unequal variances (Sig. &lt; .05): Welch + Games-Howell (or Tamhane’s T2). The
            overall test and the post hoc test have <strong>two different jobs</strong>, so you always need one of each.
          </Callout>
          <Callout tone="warn" title="Two different Bartlett tests">
            SPSS’s PCA output shows <strong>Bartlett’s test of sphericity</strong> (are the items correlated?). There is also
            a Bartlett test of equal variances, a cousin of Levene’s. They share a name and nothing else.
          </Callout>
        </div>
      </Step>

      <Step
        kind="try"
        id="try"
        title="Choose the test for your model"
        intro="Answer one question at a time. Each path ends with the test, what it answers, how to read the output and the syntax."
      >
        <TestChooser />
      </Step>

      <Step
        kind="spss"
        id="spss"
        title="One run for each model"
        intro="Ask SPSS for the checks and the alternatives in the same command, then read only the rows that the checks point you to."
      >
        <div className="space-y-5">
          <div className="rounded-xl border border-line bg-surface-2 p-5">
            <h3 className="font-semibold text-ink">ANOVA with the saved component score</h3>
            <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-lg bg-bg p-4 font-mono text-xs text-ink">{`* H2: compare the PCA score across the groups of X.
ONEWAY imm_score BY lrscale3
  /STATISTICS DESCRIPTIVES HOMOGENEITY WELCH
  /POSTHOC=TUKEY GH ALPHA(0.05).`}</pre>
            <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted">
              <li><strong className="text-ink">Test of Homogeneity of Variances:</strong> read Levene’s Sig. (based on mean).</li>
              <li><strong className="text-ink">Overall test:</strong> Sig. ≥ .05 → the ANOVA table’s F. Sig. &lt; .05 → Robust Tests of Equality of Means (Welch).</li>
              <li><strong className="text-ink">Multiple Comparisons:</strong> the Tukey HSD rows or the Games-Howell rows, matching step 2.</li>
              <li><strong className="text-ink">Effect size:</strong> η² = SS between ÷ SS total, from the ANOVA table.</li>
            </ol>
          </div>
          <div className="rounded-xl border border-line bg-surface-2 p-5">
            <h3 className="font-semibold text-ink">PCA with optional KMO and Bartlett</h3>
            <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-lg bg-bg p-4 font-mono text-xs text-ink">{`FACTOR
  /VARIABLES imbgeco imueclt imwbcnt
  /MISSING LISTWISE
  /PRINT INITIAL EXTRACTION KMO
  /CRITERIA FACTORS(1)
  /EXTRACTION PC
  /SAVE REG(ALL).
RENAME VARIABLES (FAC1_1 = imm_score).`}</pre>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              The course workflow rests on communalities, % of variance and loadings (see{" "}
              <Link href="/pca" className="underline underline-offset-2 hover:text-ink">Module 10</Link>). KMO and Bartlett
              are allowed, but only if you can explain them: KMO ≥ .5 is the minimum and ≥ .7 is good, a significant Bartlett
              test says the items are correlated, not that they form one component.
            </p>
          </div>
          <div className="rounded-xl border border-line bg-surface-2 p-5">
            <h3 className="font-semibold text-ink">Three-way crosstab</h3>
            <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-lg bg-bg p-4 font-mono text-xs text-ink">{`CROSSTABS
  /TABLES=imdfetn3 BY lrscale3 BY eisced3
  /STATISTICS=CHISQ PHI
  /CELLS=COUNT COLUMN EXPECTED.`}</pre>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Percentages within X (column percentages when X is in the columns). Read the expected-count footnote of each
              layer, then χ² and Cramér’s V, and compare the partial tables with the Total layer.
            </p>
          </div>
          <Callout tone="note" title="Using a test you did not learn in class">
            You may use it if you can say what question it answers, why your data need it and how you read its result.
            If you cannot, use the procedure from the course instead.
          </Callout>
        </div>
      </Step>

      <Step kind="test" id="test" title="Exit ticket: pick the right test" intro="Six decisions from real analysis plans. Answer, then open the reasoning.">
        <div className="space-y-5">
          {QUIZ.map((q, i) => (
            <details key={q.question} className="rounded-xl border border-line bg-surface p-5">
              <summary className="cursor-pointer font-semibold text-ink">
                {i + 1}. {q.question}
              </summary>
              <ol className="mt-4 list-[upper-alpha] space-y-1 pl-5 text-sm text-muted">
                {q.choices.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ol>
              <p className="mt-4 text-sm text-ink">
                <strong>Answer: {String.fromCharCode(65 + q.correct)}.</strong> {q.why}
              </p>
            </details>
          ))}
        </div>
      </Step>
    </ModuleShell>
  );
}
