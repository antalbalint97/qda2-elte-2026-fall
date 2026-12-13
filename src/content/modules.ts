export interface ModuleMeta {
  slug: string;
  href: string;
  number: string;
  title: string;
  short: string;
  blurb: string;
  /** Which links of the analysis chain this module trains (indices into CHAIN). */
  chain: number[];
}

export const CHAIN = [
  "Research question",
  "Variables",
  "Variable roles",
  "Measurement levels",
  "Method choice",
  "Statistical logic",
  "SPSS workflow",
  "Output interpretation",
  "Defensible conclusion",
] as const;

export const MODULES: ModuleMeta[] = [
  {
    slug: "measurement",
    href: "/measurement",
    number: "01",
    title: "Measurement Levels",
    short: "Levels",
    blurb: "Nominal, ordinal, scale and why a variable's level is not the same as its role.",
    chain: [1, 2, 3],
  },
  {
    slug: "indices",
    href: "/indices",
    number: "02",
    title: "Building an Index",
    short: "Index",
    blurb: "From several survey items to one number: reverse-scoring, Cronbach's alpha, item selection and categories.",
    chain: [1, 3, 6, 7],
  },
  {
    slug: "crosstabs",
    href: "/crosstabs",
    number: "03",
    title: "Crosstabs",
    short: "Crosstabs",
    blurb: "Denominators, row vs column percentages, expected counts, χ² and Cramer's V.",
    chain: [4, 5, 6, 7],
  },
  {
    slug: "lazarsfeld",
    href: "/lazarsfeld",
    number: "04",
    title: "Lazarsfeld Paradigm",
    short: "Lazarsfeld",
    blurb: "What happens to X → Y when you control for Z: replication, specification, explanation, interpretation.",
    chain: [2, 5, 7, 8],
  },
  {
    slug: "p-values",
    href: "/p-values",
    number: "05",
    title: "p-values",
    short: "p-values",
    blurb: "The null distribution, tail areas, sample size, and why significant does not mean important.",
    chain: [5, 7, 8],
  },
  {
    slug: "correlation",
    href: "/correlation",
    number: "06",
    title: "Correlation",
    short: "Correlation",
    blurb: "Direction and strength of linear association, Pearson vs Spearman, and what r cannot tell you.",
    chain: [3, 4, 5, 6, 7],
  },
  {
    slug: "t-tests",
    href: "/t-tests",
    number: "07",
    title: "t-tests",
    short: "t-tests",
    blurb: "One-sample, independent-samples and paired-samples: choose the comparison, read the output.",
    chain: [4, 5, 6, 7],
  },
  {
    slug: "anova",
    href: "/anova",
    number: "08",
    title: "ANOVA Mathematics Lab",
    short: "ANOVA",
    blurb: "Derive sums of squares, F and eta squared by hand, then change the data interactively.",
    chain: [1, 3, 4, 5, 6, 7, 8],
  },
  {
    slug: "variance",
    href: "/variance",
    number: "09",
    title: "Spread, Variance & Error",
    short: "Variance",
    blurb: "Why averages are not enough: variance as squares, residuals, error terms and unequal spread.",
    chain: [5, 7, 8],
  },
  {
    slug: "pca",
    href: "/pca",
    number: "10",
    title: "Principal Component Analysis",
    short: "PCA",
    blurb: "From indices and Z-scores to communality, eigenvalues, component loadings and saved SPSS scores.",
    chain: [1, 3, 4, 5, 6, 7, 8],
  },
  {
    slug: "which-test",
    href: "/which-test",
    number: "11",
    title: "Which Test, When?",
    short: "Which test",
    blurb: "Levene, Welch, Tukey, Games–Howell, KMO and Bartlett: what each test answers and when to use it.",
    chain: [4, 5, 6, 7],
  },
];

export const REVIEW_TOPICS = [
  { id: "levels", label: "Measurement levels", href: "/measurement#understand" },
  { id: "xyz", label: "X / Y / Z", href: "/measurement#roles" },
  { id: "percent", label: "Row vs column percentages", href: "/crosstabs#understand" },
  { id: "p", label: "p-value", href: "/p-values#understand" },
  { id: "chi", label: "χ² vs Cramer's V", href: "/crosstabs#chi" },
  { id: "lazarsfeld", label: "Lazarsfeld paradigm", href: "/lazarsfeld#understand" },
  { id: "pearson", label: "Pearson vs Spearman", href: "/correlation#choose" },
  { id: "ttest", label: "t-test selection", href: "/t-tests#understand" },
  { id: "anova", label: "ANOVA by hand", href: "/anova#try" },
  { id: "variance", label: "Variance and residuals", href: "/variance#squares" },
  { id: "index", label: "Index and Cronbach's alpha", href: "/indices#try" },
  { id: "pca", label: "Principal components", href: "/pca#try" },
  { id: "which-test", label: "Which test, when?", href: "/which-test#understand" },
] as const;
