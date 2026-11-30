import en from './i18n/en.json';
const copy: Record<string, string> = en;
const quranicRepo = 'https://github.com/taha3313/quranic-shazam';
const qafiyaRepo = 'https://github.com/taha3313/arabic-poetry';
const verseEvidence = quranicRepo + '/blob/1cdba63000225e7833c67e89b330894a1a14300c/backend/data/verse_audio_eval';
const reviewEvidence = qafiyaRepo + '/blob/7d5f6ba4af47f631c1d8f7d674a7d12f15eea2bd/docs';
const metadata = [
  {
    slug: 'recognition-with-uncertainty',
    project: 'Quranic Shazam',
    preview: '/projects/quranic-shazam-home.png',
    projectUrl: '/projects/quranic-shazam/',
    source: quranicRepo + '#how-recognition-works',
    evidence: quranicRepo + '/blob/main/backend/data/eval_reports/eval_20260905T233619Z.md',
    additionalSources: [
      { label: 'Ar-Rahman audio tests', href: verseEvidence + '/RAHMAN_TEST.md' },
      { label: 'Verse matching before and after', href: verseEvidence + '/README.md' },
    ],
  },
  {
    slug: 'arabic-prosody-on-a-small-server',
    project: 'Qafiya',
    preview: '/projects/qafiya-desktop.png',
    projectUrl: '/projects/qafiya/',
    source: qafiyaRepo + '#stack-and-architecture',
    evidence: qafiyaRepo + '/blob/main/docs/TASHKEEL.md',
    additionalSources: [
      { label: 'Editable verse preview', href: reviewEvidence + '/editable-poetry-preview.md' },
      { label: 'Shared input-limit regression test', href: qafiyaRepo + '/commit/51b76f08f3b9b3a9be113cff25f4b8f5285fa352' },
    ],
  },
];
export const stories = metadata.map((story, i) => ({
  ...story,
  title: copy[`story${i}Title`],
  summary: copy[`story${i}Summary`],
  sections: Array.from({ length: 4 }, (_, j) => ({ title: copy[`story${i}Section${j}Title`], text: copy[`story${i}Section${j}Text`] })),
}));
