import Link from 'next/link';
import { Layout, PageHead } from '../../components/Site';

const plans = [
  {
    name: 'Beginner',
    price: '£20',
    description: 'Build a confident foundation in practical Japanese.',
    access: 'All 28 themes at Beginner level',
    detail: 'A guided starting point for learners who want to build essential vocabulary, useful expressions and everyday confidence.',
  },
  {
    name: 'Intermediate',
    price: '£20',
    description: 'Develop more natural, flexible communication.',
    access: 'All 28 themes at Intermediate level',
    detail: 'Go deeper into each theme with more developed language, listening and communication practice.',
  },
  {
    name: 'Advanced',
    price: '£20',
    description: 'Refine nuance, expression and cultural understanding.',
    access: 'All 28 themes at Advanced level',
    detail: 'Explore each theme through more sophisticated language and a richer understanding of context.',
  },
  {
    name: 'Complete',
    price: '£50',
    description: 'The full JGT learning journey in one membership.',
    access: 'All 28 themes across all three levels',
    detail: 'Move between Beginner, Intermediate and Advanced, with the complete JGT learning library.',
    featured: true,
  },
];

const included = [
  'The original 28-theme Japanese learning programme',
  'Level-specific learning depth for the same theme sequence',
  'Yurino and native-speaker audio as lessons become available',
  'Vocabulary, grammar, listening, speaking and reading practice',
  'Quizzes, revision activities and learning progress tools as they are released',
  'Japanese culture, music, books, food and travel discoveries',
];

export default function Membership() {
  return (
    <Layout>
      <main>
        <PageHead
          eyebrow="Learn with JGT · Membership"
          title="A little more Japan, every day."
          description="A thoughtful Japanese learning membership shaped by language, music, food, travel and the culture...[truncated]