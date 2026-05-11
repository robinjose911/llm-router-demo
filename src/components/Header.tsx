export function Header() {
  return (
    <header className="sticky top-0 z-50 h-20 bg-white shadow-sm">
      <div className="mx-auto max-w-[1280px] h-full px-6 flex items-center justify-between">
        <a href="#top" className="flex items-baseline gap-2">
          <span className="font-display font-bold text-2xl text-blue tracking-tight">
            LLMDemo
          </span>
          <span className="hidden sm:inline font-sans text-sm text-gray-500">
            LLM Router Demo
          </span>
        </a>
        <a
          href="https://github.com/robinjose911/llm-router-demo"
          target="_blank"
          rel="noreferrer noopener"
          className="font-sans font-semibold text-sm text-gray-700 hover:text-blue transition-colors"
        >
          View on GitHub →
        </a>
      </div>
    </header>
  );
}
