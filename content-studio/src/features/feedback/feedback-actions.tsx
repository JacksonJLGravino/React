import { useState, useTransition } from 'react'
import { commentService } from '../../api/comments-service'
import type { Comment } from '../../api/schemas'
import { Button } from '../../components/ui/button'
import { cn } from '@/lib/cn'

type FeedbackActionsProps = {
  comment: Comment
  onChange: (comment: Comment) => void
  onOptimistChange: (comment: Comment) => void
}

export function FeedbackActions({
  comment,
  onChange,
  onOptimistChange,
}: FeedbackActionsProps) {
  const [error, setError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  console.log('isPending', isPending)

  async function runAction(action: 'resolve' | 'archive') {
    setError(null)
    startTransition(async () => {
      onOptimistChange({
        ...comment,
        status: action === 'resolve' ? 'resolved' : 'archived',
      })
      try {
        const next =
          action === 'resolve'
            ? await commentService.resolveComment(comment.id)
            : await commentService.archiveComment(comment.id)
        onChange(next)
      } catch (cause) {
        setError(
          cause instanceof Error ? cause.message : 'Não foi possível moderar.'
        )
      }
    })
  }

  return (
    <div className={cn('space-y-2', comment.status !== 'open' && 'hidden')}>
      <div className="flex flex-wrap gap-2">
        <Button type="button" size="sm" onClick={() => runAction('resolve')}>
          'Resolver'
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => runAction('archive')}
        >
          'Arquivar'
        </Button>
      </div>
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  )
}
