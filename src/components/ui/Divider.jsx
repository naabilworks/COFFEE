import { cn } from '../../utils/cn.js';

function Divider({ label, className }) {
  if (label) {
    return (
      <div
        className={cn('flex items-center gap-4', className)}
        role="separator"
        aria-label={label}
      >
        <span className="h-px flex-1 bg-stone/30" />
        <span className="text-xs uppercase tracking-widest text-stone">
          {label}
        </span>
        <span className="h-px flex-1 bg-stone/30" />
      </div>
    );
  }

  return (
    <hr className={cn('border-t border-stone/30', className)} role="separator" />
  );
}

export default Divider;