import React from 'react';
import { clsx } from 'clsx';

const Loader = ({
  size = 'md',
  className,
  message = null,
  fullScreen = false,
  withLogo = true,
  ...props
}) => {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
  };

  const loaderContent = (
    <div className="flex flex-col items-center justify-center gap-4">
      {withLogo && (
        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center animate-pulse shadow-lg">
          <svg
            className="w-10 h-10 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9.75 17L9 20m0 0l-.75 3M9 20H5m4 0h10m0 0l.75 3M19 20l.75-3m0 0h4m-4 0h-3m-10-4l1.68-5.04a2 2 0 012.92-.68l2.58 1.29a2 2 0 001.94 0l2.58-1.29a2 2 0 012.92.68L19 16M9 9a3 3 0 106 0 3 3 0 00-6 0z"
            />
          </svg>
        </div>
      )}
      <div
        className={clsx(
          'animate-spin rounded-full border-2 border-gray-300 border-t-primary-600',
          sizeClasses[size]
        )}
      ></div>
      {message && <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{message}</p>}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-white dark:bg-gray-900 bg-opacity-95 dark:bg-opacity-95 flex items-center justify-center z-50">
        {loaderContent}
      </div>
    );
  }

  return (
    <div className={clsx('flex items-center justify-center', className)} {...props}>
      {loaderContent}
    </div>
  );
};

const SkeletonLoader = ({
  className,
  ...props
}) => {
  return (
    <div
      className={clsx(
        'animate-pulse bg-gray-200 dark:bg-gray-700 rounded',
        className
      )}
      {...props}
    />
  );
};

const PageLoader = () => {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <Loader size="lg" />
    </div>
  );
};

Loader.Skeleton = SkeletonLoader;
Loader.Page = PageLoader;

export default Loader;