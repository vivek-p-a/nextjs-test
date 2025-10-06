import Head from 'next/head';
import { useState } from 'react';
import { useIssues, useCreateIssue, useUpdateIssue, useDeleteIssue, useMoveIssue } from '@/hooks/useIssues';
import { Issue, IssueStatus } from '@/types/issue';
import styles from '@/styles/Board.module.css';

export default function Board() {
  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');

  const { data: issues = [], isLoading } = useIssues();
  const createIssue = useCreateIssue();
  const updateIssue = useUpdateIssue();
  const deleteIssue = useDeleteIssue();
  const moveIssue = useMoveIssue();

  const handleCreateIssue = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const title = formData.get('title') as string;

    if (title.trim()) {
      createIssue.mutate({ title: title.trim() });
      e.currentTarget.reset();
      setIsCreating(false);
    }
  };

  const handleUpdateStatus = (id: string, status: IssueStatus) => {
    moveIssue.mutate({ id, status });
  };

  const handleStartEdit = (issue: Issue) => {
    setEditingId(issue.id);
    setEditTitle(issue.title);
  };

  const handleSaveEdit = (id: string) => {
    if (editTitle.trim()) {
      updateIssue.mutate({ id, title: editTitle.trim() });
    }
    setEditingId(null);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditTitle('');
  };

  const handleDeleteIssue = (id: string) => {
    if (confirm('Are you sure you want to delete this issue?')) {
      deleteIssue.mutate(id);
    }
  };

  const todoIssues = issues.filter((i) => i.status === 'todo');
  const inProgressIssues = issues.filter((i) => i.status === 'in-progress');
  const doneIssues = issues.filter((i) => i.status === 'done');

  return (
    <>
      <Head>
        <title>TaskFlow - Project Board</title>
        <meta name="description" content="Manage your team's work, track progress, and ship faster" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className={styles.app}>
        <aside className={styles.sidebar}>
          <div className={styles.sidebarHeader}>
            <div className={styles.logo}>
              <span className={styles.logoIcon}>🎯</span>
              <span className={styles.logoText}>TaskFlow</span>
            </div>
          </div>

          <nav className={styles.nav}>
            <a href="#" className={`${styles.navItem} ${styles.active}`}>
              <span className={styles.navIcon}>📋</span>
              <span>Board</span>
            </a>
            <a href="#" className={styles.navItem}>
              <span className={styles.navIcon}>📊</span>
              <span>Analytics</span>
            </a>
          </nav>

          <div className={styles.sidebarFooter}>
            <div className={styles.userCard}>
              <div className={styles.userAvatar}>👤</div>
              <div className={styles.userInfo}>
                <div className={styles.userName}>John Doe</div>
                <div className={styles.userRole}>Project Manager</div>
              </div>
            </div>
          </div>
        </aside>

        <div className={styles.mainContainer}>
          <header className={styles.header}>
            <h1 className={styles.headerTitle}>Board</h1>
            <div className={styles.headerActions}>
              <button className={styles.iconButton}>🔔</button>
              <button className={styles.iconButton}>⚙️</button>
            </div>
          </header>

          <main className={styles.main}>
            <div className={styles.boardHeader}>
              <div className={styles.boardInfo}>
                <h2 className={styles.boardTitle}>Project Board</h2>
                <p className={styles.boardDescription}>
                  Manage your team&apos;s work, track progress, and ship faster
                </p>
              </div>
              <button
                className={styles.createButton}
                onClick={() => setIsCreating(true)}
              >
                <span className={styles.createButtonIcon}>➕</span>
                <span>Create Issue</span>
              </button>
            </div>

            {isLoading ? (
              <div className={styles.loading}>Loading...</div>
            ) : (
              <div className={styles.columns}>
                <Column
                  title="📝 To Do"
                  count={todoIssues.length}
                  emptyIcon="📝"
                  emptyMessage="No issues in To Do"
                  emptySubtext="Create a new issue to get started"
                  issues={todoIssues}
                  onUpdateStatus={handleUpdateStatus}
                  onEdit={handleStartEdit}
                  onDelete={handleDeleteIssue}
                  editingId={editingId}
                  editTitle={editTitle}
                  setEditTitle={setEditTitle}
                  onSaveEdit={handleSaveEdit}
                  onCancelEdit={handleCancelEdit}
                />
                <Column
                  title="⚡ In Progress"
                  count={inProgressIssues.length}
                  emptyIcon="⚡"
                  emptyMessage="No issues in progress"
                  emptySubtext="Move issues here when work begins"
                  issues={inProgressIssues}
                  onUpdateStatus={handleUpdateStatus}
                  onEdit={handleStartEdit}
                  onDelete={handleDeleteIssue}
                  editingId={editingId}
                  editTitle={editTitle}
                  setEditTitle={setEditTitle}
                  onSaveEdit={handleSaveEdit}
                  onCancelEdit={handleCancelEdit}
                />
                <Column
                  title="✅ Done"
                  count={doneIssues.length}
                  emptyIcon="✅"
                  emptyMessage="No completed issues"
                  emptySubtext="Completed issues will appear here"
                  issues={doneIssues}
                  onUpdateStatus={handleUpdateStatus}
                  onEdit={handleStartEdit}
                  onDelete={handleDeleteIssue}
                  editingId={editingId}
                  editTitle={editTitle}
                  setEditTitle={setEditTitle}
                  onSaveEdit={handleSaveEdit}
                  onCancelEdit={handleCancelEdit}
                />
              </div>
            )}
          </main>
        </div>

        {isCreating && (
          <div className={styles.modal} onClick={() => setIsCreating(false)}>
            <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
              <h3 className={styles.modalTitle}>Create New Issue</h3>
              <form onSubmit={handleCreateIssue}>
                <input
                  type="text"
                  name="title"
                  placeholder="Enter issue title..."
                  className={styles.modalInput}
                  autoFocus
                  required
                />
                <div className={styles.modalActions}>
                  <button
                    type="button"
                    className={styles.modalButtonSecondary}
                    onClick={() => setIsCreating(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className={styles.modalButtonPrimary}>
                    Create
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

interface ColumnProps {
  title: string;
  count: number;
  emptyIcon: string;
  emptyMessage: string;
  emptySubtext: string;
  issues: Issue[];
  onUpdateStatus: (id: string, status: IssueStatus) => void;
  onEdit: (issue: Issue) => void;
  onDelete: (id: string) => void;
  editingId: string | null;
  editTitle: string;
  setEditTitle: (title: string) => void;
  onSaveEdit: (id: string) => void;
  onCancelEdit: () => void;
}

function Column({
  title,
  count,
  emptyIcon,
  emptyMessage,
  emptySubtext,
  issues,
  onUpdateStatus,
  onEdit,
  onDelete,
  editingId,
  editTitle,
  setEditTitle,
  onSaveEdit,
  onCancelEdit,
}: ColumnProps) {
  return (
    <div className={styles.column}>
      <div className={styles.columnHeader}>
        <h3 className={styles.columnTitle}>{title}</h3>
        <div className={styles.badge}>{count}</div>
      </div>
      <div className={styles.columnContent}>
        {issues.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>{emptyIcon}</div>
            <div className={styles.emptyMessage}>{emptyMessage}</div>
            <div className={styles.emptySubtext}>{emptySubtext}</div>
          </div>
        ) : (
          <div className={styles.issueList}>
            {issues.map((issue) => (
              <IssueCard
                key={issue.id}
                issue={issue}
                onUpdateStatus={onUpdateStatus}
                onEdit={onEdit}
                onDelete={onDelete}
                isEditing={editingId === issue.id}
                editTitle={editTitle}
                setEditTitle={setEditTitle}
                onSaveEdit={onSaveEdit}
                onCancelEdit={onCancelEdit}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

interface IssueCardProps {
  issue: Issue;
  onUpdateStatus: (id: string, status: IssueStatus) => void;
  onEdit: (issue: Issue) => void;
  onDelete: (id: string) => void;
  isEditing: boolean;
  editTitle: string;
  setEditTitle: (title: string) => void;
  onSaveEdit: (id: string) => void;
  onCancelEdit: () => void;
}

function IssueCard({
  issue,
  onUpdateStatus,
  onEdit,
  onDelete,
  isEditing,
  editTitle,
  setEditTitle,
  onSaveEdit,
  onCancelEdit,
}: IssueCardProps) {
  const getStatusLabel = (status: IssueStatus) => {
    switch (status) {
      case 'todo':
        return 'To Do';
      case 'in-progress':
        return 'In Progress';
      case 'done':
        return 'Done';
    }
  };

  return (
    <div className={styles.issueCard}>
      <div className={styles.issueHeader}>
        <div className={styles.issueInfo}>
          <span className={styles.issueEmoji}>{issue.emoji}</span>
          <span className={styles.issueNumber}>{issue.issueNumber}</span>
        </div>
        <div className={styles.statusIndicator}></div>
      </div>

      {isEditing ? (
        <div className={styles.editForm}>
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className={styles.editInput}
            autoFocus
          />
          <div className={styles.editActions}>
            <button
              className={styles.editSaveButton}
              onClick={() => onSaveEdit(issue.id)}
            >
              Save
            </button>
            <button className={styles.editCancelButton} onClick={onCancelEdit}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <h4 className={`${styles.issueTitle} ${issue.status === 'done' ? styles.completed : ''}`}>
          {issue.title}
        </h4>
      )}

      <div className={styles.issueActions}>
        <select
          className={styles.statusSelect}
          value={issue.status}
          onChange={(e) => onUpdateStatus(issue.id, e.target.value as IssueStatus)}
        >
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <button className={styles.actionButton} onClick={() => onEdit(issue)}>
          Edit
        </button>
        <button className={styles.deleteButton} onClick={() => onDelete(issue.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}
