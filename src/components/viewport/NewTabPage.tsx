import React, { useState, useRef, useEffect } from 'react';
import { ArrowUp, Search } from 'lucide-react';
import { useBrowserStore } from '../../store/browserStore';

interface NewTabPageProps {
  tabId: string;
}

export const NewTabPage: React.FC<NewTabPageProps> = ({ tabId }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const { navigateTab } = useBrowserStore();

  useEffect(() => {
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement !== inputRef.current &&
        !(document.activeElement instanceof HTMLInputElement) &&
        !(document.activeElement instanceof HTMLTextAreaElement)
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    navigateTab(tabId, query);
  };

  return (
    <div
      className="flex-1 h-full bg-[#1d1d27] flex flex-col items-center justify-center p-6 relative overflow-y-auto select-none"
      data-purpose="new-tab-content"
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute w-[460px] h-[300px] rounded-full bg-purple-700/[0.045] blur-[120px] left-1/2 top-1/2 -translate-x-1/2 -translate-y-[70%]" />
      </div>
      {/* Central Stack */}
      <div className="w-full max-w-[600px] flex flex-col items-center -mt-1 relative z-10">
        {/* Main hero mark — intentionally unframed so the planet can stand on its own. */}
        <div className="flex items-center justify-center relative w-[124px] h-[98px]" style={{ marginBottom: 28 }}>
          <span
            className="absolute w-[84px] h-[48px] rounded-full bg-slate-300/[0.10] blur-[22px]"
            aria-hidden="true"
          />
          <img
            src="./vesper-planet-mono.png"
            alt="Vesper logo"
            className="relative w-[132px] h-[132px] object-contain scale-[1.18] drop-shadow-[0_12px_22px_rgba(198,204,218,0.18)] transition-transform duration-300 hover:scale-[1.23] cursor-default"
            onError={(e) => {
              (e.target as HTMLImageElement).src = './vesper-planet-mono.png';
            }}
          />
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="w-full">
          <div className="w-full overflow-hidden rounded-2xl border border-white/[0.07] bg-[#282826] shadow-[0_18px_44px_rgba(0,0,0,0.22)] focus-within:border-purple-400/30 transition-colors">
            <div className="h-[62px] flex items-center px-5 gap-3">
              <Search className="w-[18px] h-[18px] text-neutral-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search or enter a web address"
                className="flex-1 bg-transparent text-[15px] text-neutral-100 placeholder-neutral-400 focus:outline-none border-none p-0 focus:ring-0 font-normal selection:bg-purple-600 selection:text-white"
                spellCheck={false}
                autoComplete="off"
              />
              <button
                type="submit"
                title="Search (Enter)"
                className="w-8 h-8 rounded-lg bg-white/[0.07] hover:bg-purple-600 text-neutral-400 hover:text-white flex items-center justify-center transition-all cursor-pointer shrink-0 active:scale-95"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="h-[42px] border-t border-white/[0.055] flex items-center justify-between px-5 text-[12px]">
              <span className="text-neutral-500">Private session · no telemetry</span>
              <span className="text-neutral-600">Press Enter to search</span>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewTabPage;
