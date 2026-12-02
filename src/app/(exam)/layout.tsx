/** Distraction-free layout for the exam interface (no site navigation). */
export default function ExamLayout({ children }: { children: React.ReactNode }) {
  return (
    <div id="main" className="min-h-screen bg-slate-50">
      {children}
    </div>
  );
}
