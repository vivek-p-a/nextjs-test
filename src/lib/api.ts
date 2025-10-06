import { Issue, CreateIssueInput, UpdateIssueInput, IssueStatus } from '@/types/issue';

let mockIssues: Issue[] = [
  {
    id: '1',
    title: 'FIRST PROJECT HERE',
    emoji: '🏆',
    issueNumber: '#56401e',
    status: 'done',
    createdAt: new Date('2024-01-01'),
  },
  {
    id: '2',
    title: 'New Issue 500',
    emoji: '✅',
    issueNumber: '#e6c11d',
    status: 'done',
    createdAt: new Date('2024-01-02'),
  },
];

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const generateIssueNumber = () => {
  const chars = '0123456789abcdef';
  let result = '#';
  for (let i = 0; i < 6; i++) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }
  return result;
};

const emojis = ['📝', '⚡', '✅', '🎯', '🚀', '💡', '🔧', '🎨', '🐛', '📊'];

export const api = {
  getIssues: async (): Promise<Issue[]> => {
    await delay(300);
    return [...mockIssues];
  },

  createIssue: async (input: CreateIssueInput): Promise<Issue> => {
    await delay(400);
    const newIssue: Issue = {
      id: Date.now().toString(),
      title: input.title,
      emoji: input.emoji || emojis[Math.floor(Math.random() * emojis.length)],
      issueNumber: generateIssueNumber(),
      status: 'todo',
      createdAt: new Date(),
    };
    mockIssues.push(newIssue);
    return newIssue;
  },

  updateIssue: async (input: UpdateIssueInput): Promise<Issue> => {
    await delay(300);
    const index = mockIssues.findIndex(issue => issue.id === input.id);
    if (index === -1) {
      throw new Error('Issue not found');
    }
    mockIssues[index] = {
      ...mockIssues[index],
      ...input,
    };
    return mockIssues[index];
  },

  deleteIssue: async (id: string): Promise<void> => {
    await delay(300);
    mockIssues = mockIssues.filter(issue => issue.id !== id);
  },

  moveIssue: async (id: string, status: IssueStatus): Promise<Issue> => {
    await delay(300);
    const index = mockIssues.findIndex(issue => issue.id === id);
    if (index === -1) {
      throw new Error('Issue not found');
    }
    mockIssues[index].status = status;
    return mockIssues[index];
  },
};
