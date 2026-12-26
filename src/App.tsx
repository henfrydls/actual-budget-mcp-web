import { TypingTerminal } from './components/TypingTerminal'
import { Section } from './components/Section'
import { CopyCommand } from './components/CopyCommand'
import { GithubIcon, ArrowRightIcon, ShieldIcon } from './components/Icons'

const prompts = [
  'Will my budget last this month?',
  'Spent $50 at Walmart today',
  'Which category is killing me?',
  'Move $200 from Checking to Savings',
  'Spending trends for the last 6 months',
  'Budget vs actual this month',
]

const categories = [
  {
    name: 'Read',
    count: 11,
    tools: 'accounts · budget · transactions · categories · payees · rules · schedules · balances · history · summary · reconcile check',
  },
  {
    name: 'Analyze',
    count: 5,
    tools: 'budget vs actual · projections · category trends · spending breakdown · month summary',
  },
  {
    name: 'Write & maintain',
    count: 29,
    tools: 'create · split · update · delete · transfer · recategorize · budget amounts · categories · payees · rules · accounts · bank sync · currency reconciliation · sync repair',
  },
]

const differentiators = [
  'Deletes stop and ask - every destructive tool shows what it will remove and waits for you to confirm',
  'Read-only mode - set ACTUAL_READ_ONLY=1 and the write tools disappear from the model entirely',
  'Fix many at once - edit up to 100 transactions in one call, or run your saved rules on old ones, with a preview before anything is written',
  'Analysis, not just lookups - projections, category trends, budget vs actual',
  'Multi-currency that survives reality - split transactions and residual reconciliation',
  'Say names, not IDs - "Checking" or "Groceries", not UUIDs',
  'Natural dates in English and Spanish - "last month", "este mes", "hace 3 meses"',
  'Over HTTP when you need it - one server for remote clients, a read path and a write path, each behind its own token',
  'More than one budget from one server, each opened in its own process and named in the reply',
  'Speaks the 2026-07-28 MCP protocol and the earlier ones, so new and older clients both connect',
  'Built on @actual-app/api 26.12, and tested against the version you install',
]

function App() {
  return (
    <div className="min-h-screen bg-[#0d0d10] text-[#f4f4f6]">
      {/* Skip nav for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-[#141417] focus:text-[#f4f4f6] focus:px-4 focus:py-2 focus:rounded focus:outline focus:outline-2 focus:outline-emerald-500"
      >
        Skip to main content
      </a>

      {/* Nav */}
      <header>
        <nav className="fixed top-0 w-full z-50 bg-[#0d0d10]/80 backdrop-blur-md border-b border-white/[0.09]">
          <div className="max-w-[680px] mx-auto px-6 h-12 flex items-center justify-between">
            <span className="font-mono text-sm text-[#a1a1a8] font-medium truncate max-w-[200px]">
              actual-budget-mcp
            </span>
            <div className="flex items-center gap-5">
              <a
                href="https://github.com/henfrydls/actual-budget-mcp"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-[#7e7e85] hover:text-[#a1a1a8] transition-colors duration-200 cursor-pointer min-h-[44px]"
                aria-label="View on GitHub (opens in new tab)"
              >
                <GithubIcon className="w-4 h-4" />
                <span className="font-mono text-xs hidden sm:inline">GitHub</span>
              </a>
              <a
                href="https://www.npmjs.com/package/actual-budget-mcp"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-[#7e7e85] hover:text-[#a1a1a8] transition-colors duration-200 cursor-pointer min-h-[44px] flex items-center"
                aria-label="View on npm (opens in new tab)"
              >
                npm
              </a>
            </div>
          </div>
        </nav>
      </header>

      <main id="main-content">
        {/* Hero */}
        <section className="min-h-[calc(100vh-3rem)] flex flex-col items-center justify-center px-6 pt-14">
          <div className="max-w-[680px] w-full">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-center mb-3 leading-[1.1]">
              Ask your budget anything.
            </h1>
            <p className="text-center text-[#a1a1a8] text-lg mb-10 max-w-md mx-auto">
              Connect Claude to your Actual Budget. Ask where the money went, get real analysis back, and let it write without holding your breath.
            </p>

            <TypingTerminal />

            {/* Trust line */}
            <div className="flex items-center justify-center gap-2 mt-8 text-[#7e7e85] text-sm">
              <ShieldIcon className="w-3.5 h-3.5" />
              <span>Runs on your machine by default. What you ask about goes to the AI model you use, and nowhere else.</span>
            </div>
            <p className="text-center mt-2 text-[#7e7e85] text-sm">
              Listed in the{' '}
              <a
                href="https://actualbudget.org/docs/community-repos/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-[#a1a1a8] transition-colors duration-200 cursor-pointer"
                aria-label="Actual Budget community projects (opens in new tab)"
              >
                official Actual Budget community projects
              </a>
              .
            </p>

            {/* Install */}
            <div className="mt-6 max-w-xl mx-auto">
              <CopyCommand command="claude mcp add actual-budget-mcp -e ACTUAL_SERVER_URL=http://localhost:5006 -e ACTUAL_PASSWORD=your-password -e ACTUAL_BUDGET_ID=your-budget-id -- npx -y actual-budget-mcp" />
              <p className="text-[#7e7e85] text-xs font-mono mt-3">
                On Claude Desktop there is nothing to paste:{' '}
                <a
                  href="#install"
                  className="underline underline-offset-2 hover:text-[#a1a1a8] transition-colors duration-200 cursor-pointer"
                >
                  install the extension
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        {/* How it works -MOVED UP before Just Ask */}
        <Section className="pt-16 sm:pt-20 pb-8">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-10">
            How it works.
          </h2>
          <div className="space-y-8">
            {[
              {
                step: '01',
                title: 'Install the extension, or one command',
                desc: 'Drag one file into Claude Desktop, or paste a single line for Claude Code, Cursor or Docker. No cloud accounts, no API keys to manage.',
              },
              {
                step: '02',
                title: 'Point it at your Actual Budget',
                desc: 'Set your server URL and password. The server talks directly to your Actual Budget.',
              },
              {
                step: '03',
                title: 'Ask Claude anything about your finances',
                desc: 'Query accounts, analyze trends, create transactions, reallocate budgets, without leaving the conversation.',
              },
            ].map((item) => (
              <div key={item.step} className="flex gap-5">
                <span className="font-mono text-xs text-emerald-500/50 mt-1 shrink-0">
                  {item.step}
                </span>
                <div>
                  <h3 className="text-[#a1a1a8] font-medium mb-1">{item.title}</h3>
                  <p className="text-[#7e7e85] text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Architecture diagram -responsive */}
          <div
            className="mt-14 font-mono text-xs text-center"
            role="img"
            aria-label="Architecture: Claude connects to actual-budget-mcp, which connects to your local Actual Budget instance."
          >
            <div className="flex flex-col items-center gap-2 sm:inline-flex sm:flex-row sm:gap-3 text-[#7e7e85]">
              <span className="border border-white/[0.09] rounded px-3 py-1.5 bg-[#141417]">
                Claude
              </span>
              <span className="text-emerald-500/50 hidden sm:inline">———</span>
              <span className="text-emerald-500/50 sm:hidden">↓</span>
              <span className="border border-emerald-500/25 rounded px-3 py-1.5 bg-emerald-500/[0.06] text-emerald-400/70">
                actual-budget-mcp
              </span>
              <span className="text-emerald-500/50 hidden sm:inline">———</span>
              <span className="text-emerald-500/50 sm:hidden">↓</span>
              <span className="border border-white/[0.09] rounded px-3 py-1.5 bg-[#141417]">
                Actual Budget
              </span>
            </div>
            <p className="text-[#7e7e85] mt-3">No extra service in between. Use a local model to keep everything on your machine.</p>
          </div>
        </Section>

        {/* Just Ask -NOW after How it works */}
        <Section className="pt-10 sm:pt-14 pb-8">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-10">Just ask.</h2>
          <div className="flex flex-wrap gap-2.5">
            {prompts.map((prompt) => (
              <div
                key={prompt}
                className="flex items-center gap-2.5 font-mono text-sm text-[#7e7e85] bg-[#141417] border border-white/[0.09] rounded-full px-4 py-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/60 shrink-0" />
                {prompt}
              </div>
            ))}
          </div>
          <p className="mt-8 text-[#7e7e85] text-sm leading-relaxed max-w-lg">
            Because "am I overspending on food?" shouldn't require three filters and a custom date range to answer.
          </p>
        </Section>

        {/* Capabilities */}
        <Section id="tools" className="pt-10 sm:pt-14 pb-8">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-3">
            Read, analyze, and edit.
          </h2>
          <p className="text-[#7e7e85] mb-10 text-sm">
            45 tools across 3 categories. Everything you need without leaving the conversation.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-14">
            {categories.map((cat) => (
              <div
                key={cat.name}
                className="border border-white/[0.09] rounded-lg p-5 bg-[#141417]"
              >
                <div className="flex items-center gap-2.5 mb-3">
                  <span className="font-mono text-sm font-medium text-[#a1a1a8]">{cat.name}</span>
                  <span className="font-mono text-[11px] bg-emerald-500/10 text-emerald-400/80 px-1.5 py-0.5 rounded">
                    {cat.count}
                  </span>
                </div>
                <p className="font-mono text-[11px] text-[#7e7e85] leading-relaxed">{cat.tools}</p>
              </div>
            ))}
          </div>

          <h3 className="text-sm font-medium text-[#a1a1a8] mb-4">What makes it different</h3>
          <div className="space-y-2.5">
            {differentiators.map((d) => (
              <div key={d} className="flex items-start gap-3">
                <span className="w-1 h-1 rounded-full bg-emerald-500/50 shrink-0 mt-2" />
                <span className="text-sm text-[#7e7e85] leading-relaxed">{d}</span>
              </div>
            ))}
          </div>
        </Section>

        {/* See it work */}
        <Section className="pt-10 sm:pt-14 pb-8">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-3">See it work.</h2>
          <p className="text-[#7e7e85] mb-6 text-sm">
            A real session against a demo budget. Note the second half: the delete stops and
            asks, because the transaction was already cleared.
          </p>
          <img
            src="/demo.gif"
            alt="Terminal session: asking where the money went in July returns a spending table with over-budget categories, then asking to delete a Netflix charge stops to ask for confirmation"
            width={1360}
            height={720}
            loading="lazy"
            decoding="async"
            className="w-full rounded-lg border border-white/[0.09]"
          />
        </Section>

        {/* Install */}
        <Section id="install" className="pt-10 sm:pt-14 pb-8">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-6">
            Get started.
          </h2>

          {/* Prereqs as checklist -MOVED from hero */}
          <div className="mb-6 space-y-1.5">
            <p className="text-[#7e7e85] text-sm font-mono flex items-center gap-2">
              <span className="text-emerald-500/60">✓</span> Actual Budget running with the server enabled
            </p>
            <p className="text-[#7e7e85] text-sm font-mono flex items-center gap-2">
              <span className="text-emerald-500/60">✓</span> Claude Desktop, Claude Code, or any MCP client
            </p>
          </div>

          {/* Desktop extension: the shortest route, so it goes first */}
          <div className="mb-8 rounded-lg border border-emerald-500/20 bg-emerald-500/[0.04] p-5">
            <p className="font-mono text-xs text-emerald-500/70 mb-2">Claude Desktop</p>
            <h3 className="text-lg font-medium mb-2">Install the extension</h3>
            <p className="text-[#7e7e85] text-sm leading-relaxed mb-4">
              One file, nothing to compile and no config to edit. Open Claude Desktop, go to Settings, then
              Extensions, and drag the file there. Fill in your server URL, Sync ID and password, and ask.
            </p>
            <a
              href="https://github.com/henfrydls/actual-budget-mcp/releases/latest/download/actual-budget-mcp.mcpb"
              className="inline-flex items-center gap-1.5 font-mono text-sm rounded-md border border-emerald-500/30 px-4 py-2.5 text-[#f4f4f6] hover:bg-emerald-500/10 transition-colors duration-200 cursor-pointer min-h-[44px]"
            >
              Download the extension <ArrowRightIcon />
            </a>
            <p className="text-[#7e7e85] text-xs font-mono mt-3">
              44 MB, everything included. No Node.js needed: Claude Desktop runs it on the one it ships with. On Windows, drag it into Settings, Extensions:
              double-clicking the file does not open Claude.
            </p>
          </div>

          <p className="text-[#a1a1a8] text-sm mb-3">Other clients, from the command line:</p>

          <div className="space-y-3">
            <CopyCommand
              label="Claude Code"
              command="claude mcp add actual-budget-mcp -e ACTUAL_SERVER_URL=http://localhost:5006 -e ACTUAL_PASSWORD=your-password -e ACTUAL_BUDGET_ID=your-budget-id -- npx -y actual-budget-mcp"
            />
            <CopyCommand
              label="Docker"
              command="docker run -i --rm -v actual-budget-mcp-data:/data ghcr.io/henfrydls/actual-budget-mcp:latest"
            />
            <CopyCommand
              label="npx"
              command="npx -y actual-budget-mcp"
            />
          </div>

          <p className="text-[#7e7e85] text-xs font-mono mt-4">
            Your budget ID is the Sync ID in Actual under Settings → Show advanced settings.
          </p>
          <p className="text-[#7e7e85] text-xs font-mono mt-2">
            Not ChatGPT yet: its connectors sign in through OAuth, and this server takes a fixed token over HTTP.
          </p>
          <p className="text-[#7e7e85] text-xs font-mono mt-2">
            Serving it to a remote client, or more than one budget from one server:{' '}
            <a
              href="https://github.com/henfrydls/actual-budget-mcp#running-it-over-http"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-[#a1a1a8] transition-colors duration-200 cursor-pointer"
              aria-label="Running it over HTTP, in the README (opens in new tab)"
            >
              running it over HTTP
            </a>
            {' and '}
            <a
              href="https://github.com/henfrydls/actual-budget-mcp#more-than-one-budget"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-[#a1a1a8] transition-colors duration-200 cursor-pointer"
              aria-label="More than one budget, in the README (opens in new tab)"
            >
              more than one budget
            </a>
            .
          </p>
          <p className="text-[#7e7e85] text-xs font-mono mt-2">
            Step by step, with screenshots of what to fill in:{' '}
            <a
              href="/connect-claude/"
              className="underline underline-offset-2 hover:text-[#a1a1a8] transition-colors duration-200 cursor-pointer"
            >
              How to connect Actual Budget to Claude
            </a>
            .
          </p>

          <div className="flex gap-6 mt-8">
            <a
              href="https://github.com/henfrydls/actual-budget-mcp"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-mono text-sm text-[#7e7e85] hover:text-[#a1a1a8] transition-colors duration-200 cursor-pointer min-h-[44px]"
              aria-label="View on GitHub (opens in new tab)"
            >
              GitHub <ArrowRightIcon />
            </a>
            <a
              href="https://www.npmjs.com/package/actual-budget-mcp"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-mono text-sm text-[#7e7e85] hover:text-[#a1a1a8] transition-colors duration-200 cursor-pointer min-h-[44px]"
              aria-label="View on npm (opens in new tab)"
            >
              npm <ArrowRightIcon />
            </a>
          </div>
        </Section>
      </main>

      {/* Footer */}
      <footer className="max-w-[680px] mx-auto px-6 py-12 border-t border-white/[0.09]">
        <p className="font-mono text-xs text-[#7e7e85]">
          Published by{' '}
          <span className="text-[#7e7e85]">DLSLabs</span>
          {' · '}
          Created by{' '}
          <a
            href="https://github.com/henfrydls"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#7e7e85] underline underline-offset-2 hover:text-[#a1a1a8] transition-colors duration-200 cursor-pointer"
            aria-label="henfrydls on GitHub (opens in new tab)"
          >
            @henfrydls
          </a>
        </p>
      </footer>
    </div>
  )
}

export default App
