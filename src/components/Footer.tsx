export function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-400">
      <div className="mx-auto max-w-[1280px] px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-sans text-sm">
          LLM Router Demo — powered by{" "}
          <a
            href="https://orcarouter.ai"
            target="_blank"
            rel="noreferrer noopener"
            className="text-white hover:text-cyan-bright transition-colors"
          >
            OrcaRouter
          </a>
          . Built with the AIGist24 design system.
        </p>
        <p className="font-mono text-xs">
          MIT · open source on GitHub
        </p>
      </div>
    </footer>
  );
}
