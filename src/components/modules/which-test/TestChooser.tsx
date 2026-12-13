"use client";

import { cn } from "@/lib/cn";
import { useState } from "react";

/**
 * A step-by-step chooser for the procedures used in QDA2 analysis plans and term papers.
 * Each path ends in a recommendation: the test, what it answers, how to read it and the SPSS keyword.
 */

interface Result {
  test: string;
  answers: string;
  read: string;
  spss: string;
}

interface Node {
  question: string;
  options: Array<{ label: string; next: string }>;
}

const NODES: Record<string, Node> = {
  start: {
    question: "What do you want to find out?",
    options: [
      { label: "Is there an association between two (or three) categorical variables?", next: "r-chi" },
      { label: "Do two group means differ?", next: "two" },
      { label: "Do three or more group means differ?", next: "levene" },
      { label: "Do my items fit together in one principal component?", next: "r-pca" },
      { label: "How strongly do two numeric variables move together?", next: "corr" },
    ],
  },
  two: {
    question: "Where do the two numbers come from?",
    options: [
      { label: "Two separate groups of respondents (e.g. men and women)", next: "r-tind" },
      { label: "The same respondents, measured twice (two questions or two waves)", next: "r-tpair" },
      { label: "One group, compared with a fixed reference value", next: "r-tone" },
    ],
  },
  levene: {
    question: "Run ONEWAY with HOMOGENEITY first. What does Levene's test say?",
    options: [
      { label: "Levene's Sig. ≥ .05 (equal variances not rejected)", next: "r-anova-eq" },
      { label: "Levene's Sig. < .05 (variances differ)", next: "r-anova-uneq" },
    ],
  },
  corr: {
    question: "What kind of variables are they?",
    options: [
      { label: "Both scale, and the relationship looks linear", next: "r-pearson" },
      { label: "At least one is ordinal, or the relationship is monotonic but not linear", next: "r-spearman" },
    ],
  },
};

const RESULTS: Record<string, Result> = {
  "r-chi": {
    test: "Crosstab with Pearson χ² test + Cramér's V (φ for 2×2)",
    answers: "χ²: could the association be due to sampling alone? Cramér's V: how strong is it (0 to 1)?",
    read: "First check the expected counts: no more than 20% of cells below 5, none below 1. Then read p, then V. In a three-way table, run χ² in each layer of Z and compare the partial tables with the two-way table.",
    spss: "CROSSTABS /TABLES=y BY x BY z /STATISTICS=CHISQ PHI /CELLS=COUNT COLUMN EXPECTED.",
  },
  "r-tind": {
    test: "Independent-samples t-test",
    answers: "Is the difference between the two group means larger than sampling error?",
    read: "Read Levene's test first. Sig. ≥ .05 → the 'Equal variances assumed' row; Sig. < .05 → the 'Equal variances not assumed' (Welch) row. Then read the t-test's own Sig.",
    spss: "T-TEST GROUPS=x(1 2) /VARIABLES=y.",
  },
  "r-tpair": {
    test: "Paired-samples t-test",
    answers: "Is the average within-person difference different from zero?",
    read: "The observations are not independent, so do not use the independent-samples test. Read the mean difference, t and Sig.",
    spss: "T-TEST PAIRS=y1 WITH y2 (PAIRED).",
  },
  "r-tone": {
    test: "One-sample t-test",
    answers: "Does the mean differ from a fixed value (e.g. the scale midpoint)?",
    read: "Read the mean difference from the test value, t and Sig.",
    spss: "T-TEST /TESTVAL=5 /VARIABLES=y.",
  },
  "r-anova-eq": {
    test: "Classic one-way ANOVA (F test) + Tukey post hoc",
    answers: "F: is at least one group mean different? Tukey: which pairs of groups differ?",
    read: "Report F, df and Sig. for the overall test, η² for effect size, then the significant pairs from Multiple Comparisons. A significant F does not say which groups differ; only the post hoc table does.",
    spss: "ONEWAY score BY group /STATISTICS DESCRIPTIVES HOMOGENEITY /POSTHOC=TUKEY ALPHA(0.05).",
  },
  "r-anova-uneq": {
    test: "Welch's robust ANOVA + Games–Howell (or Tamhane's T2) post hoc",
    answers: "Welch replaces the F test (is any mean different?). Games–Howell replaces Tukey (which pairs differ?). Two different jobs, so you need both.",
    read: "Read 'Robust Tests of Equality of Means' (Welch Sig.) instead of the ANOVA table's F, then the Games–Howell rows of Multiple Comparisons. Tamhane's T2 is a more conservative alternative to Games–Howell.",
    spss: "ONEWAY score BY group /STATISTICS DESCRIPTIVES HOMOGENEITY WELCH /POSTHOC=GH ALPHA(0.05).",
  },
  "r-pca": {
    test: "PCA diagnostics: communalities, explained variance, loadings (KMO and Bartlett optional)",
    answers: "Course workflow: is each communality ≥ .25, and does PC1 retain at least 33% (ideally > 50%) of the variance? KMO: are the correlations strong enough to summarise? Bartlett: are the items correlated at all?",
    read: "Remove the item with the lowest communality below .25, rerun, repeat. KMO ≥ .5 is the minimum, ≥ .7 is good. Bartlett's p < .05 only says the correlation matrix is not an identity matrix. Neither KMO nor Bartlett decides how many components to keep.",
    spss: "FACTOR /VARIABLES a b c /PRINT INITIAL EXTRACTION KMO /CRITERIA FACTORS(1) /EXTRACTION PC /SAVE REG(ALL).",
  },
  "r-pearson": {
    test: "Pearson correlation (r)",
    answers: "Direction and strength of the linear association.",
    read: "Look at the scatterplot first. r ranges from −1 to +1; Sig. tests r = 0. Correlation is not causation.",
    spss: "CORRELATIONS /VARIABLES=a b.",
  },
  "r-spearman": {
    test: "Spearman rank correlation (ρ)",
    answers: "Direction and strength of a monotonic association, using ranks.",
    read: "Read ρ like r. It is robust to outliers and works with ordinal variables.",
    spss: "NONPAR CORR /VARIABLES=a b /PRINT=SPEARMAN.",
  },
};

export function TestChooser() {
  const [path, setPath] = useState<string[]>(["start"]);
  const current = path[path.length - 1];
  const node = NODES[current];
  const result = RESULTS[current];

  return (
    <div className="rounded-2xl border border-line bg-surface p-4 sm:p-6">
      <ol className="mb-4 flex flex-wrap gap-1 text-xs text-faint" aria-label="Your choices so far">
        {path.map((p, i) => (
          <li key={`${p}-${i}`}>
            <button
              type="button"
              onClick={() => setPath(path.slice(0, i + 1))}
              className={cn("rounded px-2 py-1 font-mono hover:bg-surface-2", i === path.length - 1 && "bg-surface-2 text-ink")}
            >
              {i === 0 ? "Start" : `Step ${i + 1}`}
            </button>
          </li>
        ))}
      </ol>

      {node && (
        <fieldset>
          <legend className="text-lg font-semibold text-ink">{node.question}</legend>
          <div className="mt-4 grid gap-2">
            {node.options.map((o) => (
              <button
                key={o.next}
                type="button"
                onClick={() => setPath([...path, o.next])}
                className="rounded-xl border border-line bg-bg px-4 py-3 text-left text-sm text-ink hover:border-line-strong hover:bg-surface-2"
              >
                {o.label}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      {result && (
        <div aria-live="polite">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">Use</p>
          <h3 className="mt-1 text-xl font-semibold text-ink">{result.test}</h3>
          <dl className="mt-4 space-y-3 text-sm leading-relaxed">
            <div>
              <dt className="font-semibold text-ink">What it answers</dt>
              <dd className="text-muted">{result.answers}</dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">How to read it</dt>
              <dd className="text-muted">{result.read}</dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">SPSS syntax</dt>
              <dd>
                <pre className="mt-1 overflow-x-auto whitespace-pre-wrap rounded-lg bg-bg p-3 font-mono text-xs text-ink">{result.spss}</pre>
              </dd>
            </div>
          </dl>
          <button
            type="button"
            onClick={() => setPath(["start"])}
            className="mt-5 text-sm font-medium text-accent hover:underline"
          >
            Start again
          </button>
        </div>
      )}
    </div>
  );
}
