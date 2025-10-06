export type IssueStatus = 'todo' | 'in-progress' | 'done';

export interface Issue {
  id: string;
  title: string;
  emoji: string;
  issueNumber: string;
  status: IssueStatus;
  createdAt: Date;
}

export interface CreateIssueInput {
  title: string;
  emoji?: string;
}

export interface UpdateIssueInput {
  id: string;
  title?: string;
  emoji?: string;
  status?: IssueStatus;
}
