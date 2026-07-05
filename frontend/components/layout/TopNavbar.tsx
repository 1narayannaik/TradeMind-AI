import { Button } from "@/components/common/Button";
import { BellIcon, SearchIcon } from "@/components/common/Icons";

export function TopNavbar() {
  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-[#1e1e1e] bg-[#0b0b0b]/80 px-6 backdrop-blur-md">
      <div className="relative w-full max-w-md">
        <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
        <input
          type="search"
          placeholder="Search stocks, indices, news..."
          className="w-full rounded-lg border border-[#1e1e1e] bg-[#141414] py-2 pl-9 pr-4 text-sm text-zinc-200 placeholder:text-zinc-600 outline-none transition focus:border-[#089981]/50 focus:ring-1 focus:ring-[#089981]/30"
        />
        <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-[#2a2a2a] bg-[#1a1a1a] px-1.5 py-0.5 text-[10px] text-zinc-500 sm:inline">
          ⌘K
        </kbd>
      </div>

      <div className="ml-6 flex items-center gap-3">
        <Button variant="ghost" className="relative" aria-label="Notifications">
          <BellIcon className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#089981] ring-2 ring-[#0b0b0b]" />
        </Button>

        <div className="h-6 w-px bg-[#1e1e1e]" />

        <button
          type="button"
          className="flex items-center gap-2.5 rounded-lg py-1 pl-1 pr-2 transition hover:bg-[#141414]"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#089981] to-[#066b5e] text-xs font-bold text-white">
            NN
          </div>
          <div className="hidden text-left sm:block">
            <p className="text-sm font-medium text-zinc-200">Narayan Naik</p>
            <p className="text-[11px] text-zinc-500">Premium</p>
          </div>
        </button>
      </div>
    </header>
  );
}
