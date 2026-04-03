import Link from 'next/link';
import React from 'react';

type ButtonProps =
  | (React.ButtonHTMLAttributes<HTMLButtonElement> & { as?: 'button' })
  | ({ as: 'a'; href: string; className?: string; children: React.ReactNode });

export default function Button(props: ButtonProps) {
  const { as = 'button', children, className = '', ...rest } = props as any;
  if (as === 'a') {
    // Render as Next.js Link
    return (
      <Link
        href={rest.href}
        className={`px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition font-semibold ${className}`}
      >
        {children}
      </Link>
    );
  }
  // Render as button
  return (
    <button
      className={`px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition font-semibold ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
