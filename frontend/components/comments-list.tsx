import { formatDate } from '@/lib/format';
import { type Comment } from '@/lib/types';

interface CommentsListProps {
  comments: Comment[];
}

export function CommentsList({ comments }: CommentsListProps) {
  if (comments.length === 0) {
    return (
      <div className="space-y-6">
        <p className="text-sm text-on-surface-variant">Поки немає коментарів. Напишіть внутрішню нотатку нижче.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {comments.map((comment) => (
        <div key={comment._id} className="group">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-bold text-primary">Користувач</span>
            <span className="text-[10px] text-on-surface-variant tracking-wider uppercase">
              {formatDate(comment.createdAt)}
            </span>
          </div>
          <p className="text-sm text-on-surface leading-relaxed whitespace-pre-wrap">
            {comment.text}
          </p>
        </div>
      ))}
    </div>
  );
}
