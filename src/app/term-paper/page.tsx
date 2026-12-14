import { Callout } from "@/components/ui/Callout";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Term paper structure",
  description: "How to structure the QDA2 final term paper: sections, table templates, reporting in words and a final checklist.",
};

const PDF = "/downloads/qda2-term-paper-structure.pdf";
const DOCX = "/downloads/qda2-term-paper-structure.docx";

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="text-2xl font-semibold tracking-tight text-ink">{title}</h2>
      <div className="mt-3 space-y-3 leading-relaxed text-muted [&_strong]:text-ink">{children}</div>
    </section>
  );
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-line">
      <table className="w-full text-left text-sm">
        <thead className="bg-surface-2 text-ink">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-3 py-2 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} className="px-3 py-2 align-top">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const MAP: string[][] = [
  ["Introduction", "1. Introduction: topic and research questions"],
  ["Theoretical background, hypothesis", "2. Hypotheses and their justification"],
  ["Data and methods", "3. Data and variables, including the principal component"],
  ["Findings (Tables 1–3, Figure 1)", "4. Cross-tabulation results · 5. ANOVA results"],
  ["Discussion and conclusion", "6. Conclusion and limitations"],
];

const CHECKLIST = [
  "I used my assigned ESS wave, and the syntax opens with a comment naming the exact dataset.",
  "Every correction requested in my analysis plan feedback is made.",
  "The syntax runs without errors from a freshly opened dataset and produces exactly the numbers in my paper.",
  "Each hypothesis is justified, and the conclusion says whether it was supported.",
  "I explain what high and low component scores mean.",
  "For the crosstab, I discuss the two-dimensional table, the partial tables and the elaboration pattern.",
  "For the ANOVA, I report Levene, the matching overall test, η² and the matching post hoc test.",
  "I report effect sizes, not only p-values, and make no causal claims the data cannot support.",
  "Tables are my own, numbered and titled, with a source line.",
  "Every method I use is one I can explain: what it tests, why I chose it and how I read it.",
  "I did not use generative AI for any part of the analysis or the text.",
];

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-24 pt-10 sm:px-6 sm:pt-14">
      <p className="font-mono text-xs tracking-widest text-faint">FINAL TERM PAPER</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">How to structure your term paper</h1>
      <p className="mt-4 text-lg leading-relaxed text-muted">
        Your final term paper should read like a short empirical journal article. Our model is the paper we discussed in
        class: Fodor, É., Gregor, A., Koltai, J. and Kováts, E. (2021) ‘The impact of COVID-19 on the gender division of
        childcare work in Hungary’, <em>European Societies</em>, 23(S1), S95–S110 (
        <a href="https://doi.org/10.1080/14616696.2020.1817522" className="underline underline-offset-2 hover:text-ink">
          doi:10.1080/14616696.2020.1817522
        </a>
        ).
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href={PDF} download className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-ink hover:opacity-90">
          Download PDF
        </a>
        <a href={DOCX} download className="rounded-lg border border-line px-4 py-2 text-sm font-semibold text-ink hover:bg-surface-2">
          Download Word
        </a>
      </div>

      <Callout tone="key" title="Deadline" className="mt-8">
        Submit three files on Canvas by <strong>Thursday, 17 December 2026</strong>: the paper (.docx, not PDF), the
        commented SPSS syntax (.sps) and the matching output (.spv).
      </Callout>

      <div className="mt-12 space-y-12">
        <Section id="map" title="From the model paper to yours">
          <p>
            The model paper moves from a question, through an argument that leads to a hypothesis, to data and methods,
            findings and a conclusion. Your paper follows the same logic, scaled to the course: no literature review is
            required, and your two models are the three-dimensional cross-tabulation and the one-way ANOVA with your
            principal component. There is no page limit: what counts is that each section does its job clearly.
          </p>
          <Table head={["Model paper", "Your term paper"]} rows={MAP} />
        </Section>

        <Section id="sections" title="Section by section">
          <h3 className="text-lg font-semibold text-ink">Title</h3>
          <p>
            Name the outcome, the main explanatory factor and the population, for example:{" "}
            <em>Subjective health and life satisfaction in Hungary</em>.
          </p>

          <h3 className="pt-2 text-lg font-semibold text-ink">1. Introduction</h3>
          <ul className="list-disc space-y-1 pl-5">
            <li>The social problem and why it matters, in two or three sentences.</li>
            <li>Your research question(s): one or two, for the two models.</li>
            <li>One sentence on what you do: data, the two models.</li>
          </ul>

          <h3 className="pt-2 text-lg font-semibold text-ink">2. Hypotheses</h3>
          <p>Give the reasons first, then the hypothesis, as the model paper does.</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>For each model: the argument (two to four sentences of sociological reasoning), then the hypothesis.</li>
            <li>
              Write it in terms you can test: <em>H1: Respondents in poor subjective health are more likely to be
              dissatisfied with their lives than those in good health, and this difference remains when age group is
              controlled.</em>
            </li>
          </ul>

          <h3 className="pt-2 text-lg font-semibold text-ink">3. Data and variables</h3>
          <ul className="list-disc space-y-1 pl-5">
            <li><strong>Data:</strong> your assigned ESS wave and file, country, sample size, weighting.</li>
            <li>
              <strong>Variables:</strong> the original ESS item, its role (dependent, independent, control) and the
              recoding with its justification, including missing values.
            </li>
            <li>
              <strong>Principal component:</strong> which items and why they belong together, reverse coding, item
              deletion with reasons, explained variance, communalities, loadings, and what high and low scores mean.
            </li>
          </ul>

          <h3 className="pt-2 text-lg font-semibold text-ink">4. Results: three-dimensional cross-tabulation</h3>
          <ol className="list-decimal space-y-1 pl-5">
            <li>The two-dimensional relationship: conditional percentages, χ², Cramér’s V or φ, in words.</li>
            <li>The partial tables: the same relationship within each category of the control variable.</li>
            <li>
              Elaboration: compare the partial tables with the two-dimensional table. Which pattern do you see, and is it
              consistent with your hypothesis?
            </li>
          </ol>

          <h3 className="pt-2 text-lg font-semibold text-ink">5. Results: one-way ANOVA</h3>
          <ol className="list-decimal space-y-1 pl-5">
            <li>Group means and standard deviations of the component score.</li>
            <li>Levene’s test, and the choice of test that follows from it.</li>
            <li>The overall test (F or Welch) and the effect size (η²).</li>
            <li>The post hoc comparisons: which groups differ, and in which direction.</li>
            <li>What this means for your hypothesis.</li>
          </ol>
          <p>
            Unsure which test to report? See{" "}
            <Link href="/which-test" className="underline underline-offset-2 hover:text-ink">
              Which Test, When?
            </Link>
          </p>

          <h3 className="pt-2 text-lg font-semibold text-ink">6. Conclusion and limitations</h3>
          <ul className="list-disc space-y-1 pl-5">
            <li>Answer your research questions directly, and say whether the hypotheses were supported.</li>
            <li>Limitations: cross-sectional data and no causal claims, recoding choices, small cells, what the component does not measure.</li>
            <li>No new results here.</li>
          </ul>
        </Section>

        <Section id="tables" title="Tables">
          <p>
            Put your own tables in the paper, numbered and titled, and refer to each in the text. Never paste raw SPSS
            output. Every table needs a source line, e.g. <em>Source: ESS Round X, Hungary, own calculation; weighted;
            N = …</em>
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li><strong>Table 1.</strong> Variables used: ESS item, role, categories after recoding, valid N.</li>
            <li><strong>Table 2.</strong> The principal component: communalities, loadings, explained variance.</li>
            <li><strong>Table 3.</strong> Y by X, controlled for Z: percentages for all respondents and for each Z category, with χ² and Cramér’s V.</li>
            <li><strong>Table 4.</strong> Mean component score by group: N, mean, SD, Levene, the overall test, η² and the significant pairwise differences.</li>
          </ul>
          <p>The downloadable version contains empty templates for all four tables.</p>
        </Section>

        <Section id="words" title="Writing a result in words">
          <p>Give the finding first, then the number that supports it. The numbers below are invented; they only show the format.</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <em>Respondents in poor health were twice as likely to be dissatisfied with their lives as those in good
              health (38% vs 19%; χ²(4) = 52.3, p &lt; .001, Cramér’s V = .17).</em>
            </li>
            <li>
              <em>Levene’s test indicated unequal variances (p = .002), so we report Welch’s test: the mean scores differed
              between groups (Welch F(2, 512.4) = 14.6, p &lt; .001; η² = .03).</em>
            </li>
          </ul>
          <p>Always add the substantive meaning: a significant result can still be a small effect.</p>
        </Section>

        <Section id="checklist" title="Final checklist">
          <ul className="space-y-2">
            {CHECKLIST.map((c) => (
              <li key={c} className="flex gap-3">
                <span aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 rounded border border-line-strong" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
          <p>
            Formatting: Times New Roman, Garamond, Calibri or Cambria, 12 pt, 1.5 line spacing, justified.
          </p>
        </Section>
      </div>
    </div>
  );
}
