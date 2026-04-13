import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ліди | LeadCurator',
  description: 'Проста міні-CRM для відстеження лідів та коментарів'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="light">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-surface font-body text-on-surface min-h-screen flex flex-col">
        <header className="flex justify-between items-center px-8 py-4 w-full sticky top-0 z-50 bg-slate-50 dark:bg-slate-950">
          <div className="flex items-center gap-8">
            <span className="text-xl font-black tracking-tighter text-slate-900 dark:text-slate-50">LeadCurator</span>
          </div>
        </header>

        <main className="flex-grow max-w-7xl mx-auto w-full px-8 py-12">
          {children}
        </main>

        <footer className="flex flex-col md:flex-row justify-between items-center px-8 py-12 w-full mt-auto bg-slate-50 dark:bg-slate-950 border-t border-slate-200/10 dark:border-slate-800/10">
          <span className="text-slate-500 dark:text-slate-400 label-md tracking-widest uppercase Inter text-xs">© 2026 LeadCurator Precision CRM</span>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-300 transition-colors duration-200 label-md tracking-widest uppercase text-xs" href="#">Політика конфіденційності</a>
            <a className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-300 transition-colors duration-200 label-md tracking-widest uppercase text-xs" href="#">Умови використання</a>
            <a className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-300 transition-colors duration-200 label-md tracking-widest uppercase text-xs" href="#">Підтримка</a>
          </div>
        </footer>
      </body>
    </html>
  );
}
