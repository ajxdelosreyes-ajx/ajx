import { useEffect } from "react";

export default function Page({ title, children }) {
  useEffect(() => {
    document.title = title;
  }, [title]);

  return (
    <main className="doc" id="content" tabIndex={-1}>
      {children}
    </main>
  );
}
