interface AccountPlaceholderProps {
  message: string;
}

export function AccountPlaceholder({ message }: AccountPlaceholderProps) {
  return (
    <div className="app-card p-6 text-sm leading-relaxed text-ink-soft">
      {message}
    </div>
  );
}
