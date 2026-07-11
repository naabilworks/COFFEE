import { cn } from '../../utils/cn.js';

function Container({ as: Tag = 'div', children, className, ...props }) {
  return (
    <Tag
      className={cn('mx-auto w-full max-w-container px-6 md:px-10 xl:px-16', className)}
      {...props}
    >
      {children}
    </Tag>
  );
}

export default Container;