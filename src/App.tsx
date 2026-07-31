import { useState, useCallback } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { fileTree, FileNode } from './data/projectContent';

// ─── Utility ──────────────────────────────────────────────────────────────────
function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}

// ─── Badge ────────────────────────────────────────────────────────────────────
function Badge({ text, color }: { text: string; color: string }) {
  const colorMap: Record<string, string> = {
    blue: 'bg-blue-100 text-blue-700 border border-blue-200',
    green: 'bg-emerald-100 text-emerald-700 border border-emerald-200',
    purple: 'bg-violet-100 text-violet-700 border border-violet-200',
    orange: 'bg-orange-100 text-orange-700 border border-orange-200',
    yellow: 'bg-amber-100 text-amber-700 border border-amber-200',
    red: 'bg-red-100 text-red-700 border border-red-200',
  };
  return (
    <span className={cn('text-[10px] font-semibold px-1.5 py-0.5 rounded-full leading-none', colorMap[color] || colorMap.blue)}>
      {text}
    </span>
  );
}

// ─── Sidebar File Tree ─────────────────────────────────────────────────────────
function FileTreeItem({
  node,
  depth = 0,
  selectedId,
  onSelect,
}: {
  node: FileNode;
  depth?: number;
  selectedId: string | null;
  onSelect: (node: FileNode) => void;
}) {
  const [open, setOpen] = useState(true);
  const isFolder = node.type === 'folder';
  const isSelected = selectedId === node.id;

  const handleClick = () => {
    if (isFolder) {
      setOpen(!open);
    } else {
      onSelect(node);
    }
  };

  return (
    <div>
      <button
        onClick={handleClick}
        className={cn(
          'w-full flex items-center gap-1.5 px-2 py-1 rounded-md text-left text-sm transition-all group',
          isSelected
            ? 'bg-blue-600 text-white'
            : 'text-slate-300 hover:bg-slate-700 hover:text-white',
          depth === 0 && !isFolder && 'pl-2',
          depth === 1 && 'pl-5',
          depth === 2 && 'pl-8',
        )}
        style={{ paddingLeft: `${depth * 14 + 8}px` }}
      >
        {isFolder && (
          <span className="text-xs text-slate-400 group-hover:text-slate-200 transition-colors">
            {open ? '▾' : '▸'}
          </span>
        )}
        <span className="text-base leading-none">{node.icon}</span>
        <span className="flex-1 font-mono text-xs truncate">{node.name}</span>
        {node.badge && (
          <Badge text={node.badge} color={isSelected ? 'blue' : node.badgeColor || 'blue'} />
        )}
      </button>
      {isFolder && open && node.children && (
        <div>
          {node.children.map((child) => (
            <FileTreeItem
              key={child.id}
              node={child}
              depth={depth + 1}
              selectedId={selectedId}
              onSelect={onSelect}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Markdown Renderer ─────────────────────────────────────────────────────────
function MarkdownViewer({ content }: { content: string }) {
  return (
    <div className="prose prose-slate prose-sm max-w-none
      prose-headings:font-bold prose-headings:text-slate-900
      prose-h1:text-2xl prose-h1:border-b prose-h1:border-slate-200 prose-h1:pb-3 prose-h1:mb-6
      prose-h2:text-xl prose-h2:mt-8 prose-h2:mb-3
      prose-h3:text-base prose-h3:mt-6 prose-h3:mb-2
      prose-p:text-slate-700 prose-p:leading-relaxed
      prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline
      prose-code:text-violet-700 prose-code:bg-violet-50 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-xs prose-code:font-mono prose-code:before:content-none prose-code:after:content-none
      prose-pre:bg-slate-900 prose-pre:border prose-pre:border-slate-700 prose-pre:rounded-xl prose-pre:text-xs
      prose-pre:overflow-x-auto
      prose-table:text-sm
      prose-thead:bg-slate-100
      prose-th:font-semibold prose-th:text-slate-700 prose-th:px-3 prose-th:py-2
      prose-td:px-3 prose-td:py-2 prose-td:text-slate-600
      prose-tr:border-b prose-tr:border-slate-100
      prose-blockquote:border-l-4 prose-blockquote:border-blue-400 prose-blockquote:bg-blue-50 prose-blockquote:text-blue-800 prose-blockquote:rounded-r-lg prose-blockquote:px-4 prose-blockquote:py-2 prose-blockquote:not-italic
      prose-ul:text-slate-700 prose-ol:text-slate-700
      prose-li:my-0.5
      prose-hr:border-slate-200
      prose-strong:text-slate-900">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          // Custom table styling
          table: ({ children }) => (
            <div className="overflow-x-auto my-4 rounded-xl border border-slate-200 shadow-sm">
              <table className="min-w-full divide-y divide-slate-200">{children}</table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="bg-gradient-to-r from-slate-100 to-slate-50">{children}</thead>
          ),
          th: ({ children }) => (
            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wide whitespace-nowrap">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="px-4 py-2.5 text-sm text-slate-700 border-t border-slate-100">
              {children}
            </td>
          ),
          tr: ({ children }) => (
            <tr className="hover:bg-slate-50 transition-colors">{children}</tr>
          ),
          // Custom code block
          pre: ({ children }) => (
            <pre className="bg-slate-900 text-slate-100 rounded-xl p-4 overflow-x-auto text-xs font-mono leading-relaxed border border-slate-700 shadow-inner">
              {children}
            </pre>
          ),
          code: ({ inline, children, ...props }: { inline?: boolean; children?: React.ReactNode }) => {
            if (inline) {
              return (
                <code className="bg-violet-50 text-violet-700 px-1.5 py-0.5 rounded text-xs font-mono border border-violet-100" {...props}>
                  {children}
                </code>
              );
            }
            return <code className="text-slate-200 text-xs font-mono">{children}</code>;
          },
          // Custom blockquote
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-blue-400 bg-blue-50 text-blue-900 rounded-r-xl px-4 py-3 my-4 not-italic">
              {children}
            </blockquote>
          ),
          // Custom headings with anchors
          h1: ({ children }) => (
            <h1 className="text-2xl font-bold text-slate-900 border-b-2 border-slate-200 pb-3 mb-6 mt-2">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="text-lg font-bold text-slate-800 mt-8 mb-3 pb-1 border-b border-slate-100">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="text-base font-semibold text-slate-800 mt-6 mb-2">{children}</h3>
          ),
          // Checkbox list items
          li: ({ children, ...props }) => (
            <li className="my-0.5 text-slate-700" {...props}>
              {children}
            </li>
          ),
          // Horizontal rule
          hr: () => <hr className="border-slate-200 my-8" />,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

// ─── Workflow Step Cards ───────────────────────────────────────────────────────
function WorkflowOverview() {
  const steps = [
    {
      step: '01',
      title: 'Upload Transcript',
      tool: 'NotebookLM',
      toolColor: 'from-emerald-500 to-teal-500',
      icon: '📤',
      input: 'Raw transcript file (.txt, .pdf, .docx)',
      output: 'Source-ready meeting content',
      time: '2–4 min',
      bg: 'from-emerald-50 to-teal-50 border-emerald-200',
    },
    {
      step: '02',
      title: 'Extract Key Information',
      tool: 'NotebookLM',
      toolColor: 'from-emerald-500 to-teal-500',
      icon: '🔍',
      input: 'Source content in NotebookLM notebook',
      output: 'Structured meeting summary',
      time: '1–3 min',
      bg: 'from-emerald-50 to-teal-50 border-emerald-200',
    },
    {
      step: '03',
      title: 'Generate Meeting Minutes',
      tool: 'ChatGPT',
      toolColor: 'from-violet-500 to-purple-500',
      icon: '📝',
      input: 'Structured summary from NotebookLM',
      output: 'Professional meeting minutes (10 sections)',
      time: '2–4 min',
      bg: 'from-violet-50 to-purple-50 border-violet-200',
    },
    {
      step: '04',
      title: 'Review & Improve',
      tool: 'ChatGPT',
      toolColor: 'from-violet-500 to-purple-500',
      icon: '✅',
      input: 'Draft meeting minutes',
      output: 'Polished doc with [VERIFY] flags',
      time: '1–2 min',
      bg: 'from-violet-50 to-purple-50 border-violet-200',
    },
    {
      step: '05',
      title: 'Export',
      tool: 'ChatGPT / Google Docs',
      toolColor: 'from-orange-500 to-amber-500',
      icon: '📦',
      input: 'Reviewed final minutes',
      output: 'Markdown, PDF, DOCX files',
      time: '1–3 min',
      bg: 'from-orange-50 to-amber-50 border-orange-200',
    },
  ];

  const timingRows = [
    { task: 'Transcript review', manual: '15–20 min', workflow: '2–3 min', saved: '~15 min' },
    { task: 'Key point extraction', manual: '10–15 min', workflow: '1–2 min', saved: '~12 min' },
    { task: 'Writing meeting minutes', manual: '20–30 min', workflow: '3–5 min', saved: '~23 min' },
    { task: 'Proofreading & editing', manual: '10–15 min', workflow: '1–2 min', saved: '~12 min' },
    { task: 'Formatting & export', manual: '5–10 min', workflow: '1–2 min', saved: '~7 min' },
  ];

  const runs = [
    { num: '01', name: 'Weekly Dev Team Meeting', score: '9.1', saved: '~55 min', badge: 'bg-emerald-100 text-emerald-700' },
    { num: '02', name: 'Sprint Planning Meeting', score: '8.7', saved: '~76 min', badge: 'bg-emerald-100 text-emerald-700' },
    { num: '03', name: 'Client Requirements Discussion', score: '8.2', saved: '~66 min', badge: 'bg-amber-100 text-amber-700' },
    { num: '04', name: 'Project Status Meeting', score: '9.4', saved: '~64 min', badge: 'bg-emerald-100 text-emerald-700' },
    { num: '05', name: 'Product Brainstorming Session', score: '7.6', saved: '~37 min', badge: 'bg-amber-100 text-amber-700' },
  ];

  const failures = [
    { issue: 'Poor transcript quality', impact: 'High', example: 'Heavy crosstalk causes garbled speaker attribution and missed decisions' },
    { issue: 'Speaker ID errors', impact: 'Medium', example: 'Teams auto-transcript labels participant as "Unknown Speaker"' },
    { issue: 'Incomplete recordings', impact: 'High', example: 'Meeting cut off — critical decisions in final 10 minutes not captured' },
    { issue: 'Missing deadlines', impact: 'Medium', example: '"Let\'s do this soon" not captured as a concrete deadline' },
    { issue: 'Hallucinated tasks', impact: 'High', example: 'AI invents action item with plausible-sounding owner and deadline' },
    { issue: 'Duplicate action items', impact: 'Low', example: '"Create Jira ticket" and "Set up sprint board" referring to same task' },
    { issue: 'Formatting inconsistencies', impact: 'Low', example: 'Date formats mix "Jan 15" and "15/01/2024" in same document' },
    { issue: 'Very large transcripts', impact: 'High', example: '3-hour all-hands (50k+ words) exceeds NotebookLM context window' },
  ];

  return (
    <div className="space-y-12">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-900 p-8 text-white shadow-2xl">
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #3b82f6 0%, transparent 60%), radial-gradient(circle at 80% 20%, #8b5cf6 0%, transparent 50%)' }} />
        <div className="relative">
          <div className="flex items-start gap-4 mb-6">
            <div className="p-3 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
              <span className="text-4xl">🤖</span>
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="text-xs font-semibold bg-blue-500/30 border border-blue-400/30 text-blue-200 px-2.5 py-1 rounded-full">FL-04</span>
                <span className="text-xs font-semibold bg-violet-500/30 border border-violet-400/30 text-violet-200 px-2.5 py-1 rounded-full">General AI Fluency</span>
                <span className="text-xs font-semibold bg-emerald-500/30 border border-emerald-400/30 text-emerald-200 px-2.5 py-1 rounded-full">✅ Production Ready</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold leading-tight">
                AI Meeting Notes Automation Workflow
              </h1>
              <p className="text-blue-200 text-sm mt-1">Ship an Automation Workflow v2</p>
            </div>
          </div>
          <p className="text-slate-200 text-sm leading-relaxed max-w-2xl">
            A no-code AI workflow that transforms raw meeting transcripts into professional meeting minutes,
            action items, task assignments, and follow-up summaries — using <strong className="text-white">NotebookLM</strong> and <strong className="text-white">ChatGPT</strong>.
            Reduces 60–90 minutes of manual work to under 15 minutes.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
            {[
              { label: 'Workflow Steps', value: '5' },
              { label: 'Avg Time Saved', value: '~69 min' },
              { label: 'Workflow Runs', value: '5' },
              { label: 'No-Code Tools', value: '2' },
            ].map((s) => (
              <div key={s.label} className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/10 text-center">
                <div className="text-2xl font-bold text-white">{s.value}</div>
                <div className="text-xs text-blue-200 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Workflow Steps */}
      <div>
        <h2 className="text-lg font-bold text-slate-900 mb-1">Workflow Steps</h2>
        <p className="text-sm text-slate-500 mb-5">Five distinct steps from raw transcript to polished, exported meeting minutes</p>
        <div className="space-y-3">
          {steps.map((s, i) => (
            <div key={s.step} className="relative">
              <div className={cn('rounded-xl border p-4 bg-gradient-to-r', s.bg, 'transition-all hover:shadow-md')}>
                <div className="flex items-start gap-4">
                  <div className={cn('flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br text-white flex items-center justify-center text-lg shadow-sm', s.toolColor)}>
                    {s.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Step {s.step}</span>
                      <span className={cn('text-xs font-semibold px-2 py-0.5 rounded-full bg-gradient-to-r text-white', s.toolColor)}>
                        {s.tool}
                      </span>
                      <span className="text-xs text-slate-500 bg-white/60 px-2 py-0.5 rounded-full border border-slate-200">⏱ {s.time}</span>
                    </div>
                    <h3 className="font-bold text-slate-900 text-base">{s.title}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                      <div className="flex items-start gap-1.5">
                        <span className="text-xs font-semibold text-slate-400 mt-0.5 w-10 flex-shrink-0">IN:</span>
                        <span className="text-xs text-slate-600">{s.input}</span>
                      </div>
                      <div className="flex items-start gap-1.5">
                        <span className="text-xs font-semibold text-slate-400 mt-0.5 w-10 flex-shrink-0">OUT:</span>
                        <span className="text-xs text-slate-600">{s.output}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {i < steps.length - 1 && (
                <div className="flex justify-center my-1">
                  <div className="w-0.5 h-3 bg-slate-300" />
                  <div className="absolute">
                    <span className="text-slate-300 text-sm">▼</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Timing Comparison */}
      <div>
        <h2 className="text-lg font-bold text-slate-900 mb-1">⏱️ Timing Comparison</h2>
        <p className="text-sm text-slate-500 mb-4">Manual process vs. AI workflow — measured across 5 real workflow runs</p>
        <div className="rounded-xl border border-slate-200 overflow-hidden shadow-sm">
          <table className="min-w-full">
            <thead>
              <tr className="bg-gradient-to-r from-slate-100 to-slate-50">
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wide">Task</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wide">Manual Time</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wide">Workflow Time</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wide">Time Saved</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {timingRows.map((r) => (
                <tr key={r.task} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 text-sm text-slate-700 font-medium">{r.task}</td>
                  <td className="px-4 py-3 text-sm text-slate-500">{r.manual}</td>
                  <td className="px-4 py-3 text-sm text-emerald-700 font-medium">{r.workflow}</td>
                  <td className="px-4 py-3 text-sm">
                    <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full text-xs font-semibold">{r.saved}</span>
                  </td>
                </tr>
              ))}
              <tr className="bg-gradient-to-r from-slate-900 to-slate-800 text-white">
                <td className="px-4 py-3 text-sm font-bold">Total</td>
                <td className="px-4 py-3 text-sm font-bold text-slate-300">60–90 min</td>
                <td className="px-4 py-3 text-sm font-bold text-emerald-400">8–14 min</td>
                <td className="px-4 py-3 text-sm">
                  <span className="bg-emerald-500 text-white px-2 py-0.5 rounded-full text-xs font-bold">~69 min saved</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-500 mt-2 italic">* Workflow setup time (one-time): ~30–45 minutes. Per-meeting overhead after setup: &lt;2 minutes.</p>
      </div>

      {/* Workflow Runs Summary */}
      <div>
        <h2 className="text-lg font-bold text-slate-900 mb-1">🏃 Workflow Runs</h2>
        <p className="text-sm text-slate-500 mb-4">Five complete real-world workflow executions across different meeting types</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {runs.map((r) => (
            <div key={r.num} className="rounded-xl border border-slate-200 bg-white p-4 hover:shadow-md transition-all hover:border-slate-300">
              <div className="flex items-start justify-between mb-2">
                <span className="text-2xl font-black text-slate-200 font-mono">#{r.num}</span>
                <span className={cn('text-xs font-bold px-2 py-1 rounded-lg', r.badge)}>
                  ★ {r.score}/10
                </span>
              </div>
              <h3 className="font-semibold text-slate-800 text-sm leading-snug">{r.name}</h3>
              <div className="mt-2 flex items-center gap-1">
                <span className="text-xs text-slate-500">Time saved:</span>
                <span className="text-xs font-bold text-emerald-600">{r.saved}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Known Failure Points */}
      <div>
        <h2 className="text-lg font-bold text-slate-900 mb-1">⚠️ Known Failure Points</h2>
        <p className="text-sm text-slate-500 mb-4">Realistic edge cases and their mitigations — documented for responsible AI use</p>
        <div className="space-y-2">
          {failures.map((f) => (
            <div key={f.issue} className="rounded-xl border border-slate-200 bg-white p-4 flex items-start gap-3 hover:shadow-sm transition-all">
              <div className={cn(
                'flex-shrink-0 w-2 h-2 rounded-full mt-1.5',
                f.impact === 'High' ? 'bg-red-500' : f.impact === 'Medium' ? 'bg-amber-500' : 'bg-slate-400'
              )} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-sm font-semibold text-slate-800">{f.issue}</span>
                  <span className={cn(
                    'text-xs font-medium px-1.5 py-0.5 rounded',
                    f.impact === 'High' ? 'bg-red-100 text-red-700' :
                    f.impact === 'Medium' ? 'bg-amber-100 text-amber-700' :
                    'bg-slate-100 text-slate-600'
                  )}>
                    {f.impact}
                  </span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">{f.example}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Human Review Checklist */}
      <div>
        <h2 className="text-lg font-bold text-slate-900 mb-1">✅ Human Review Checklist</h2>
        <p className="text-sm text-slate-500 mb-4">Required checks before distributing AI-generated meeting minutes</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              title: 'Participants', color: 'blue', items: [
                'All participant names correctly spelled',
                'Job titles and roles are accurate',
                'No participants missing from the list',
                'External participants correctly labeled',
              ]
            },
            {
              title: 'Action Items', color: 'green', items: [
                'Every action item has a single named owner',
                'Every action item has a specific deadline',
                'No AI-invented action items (hallucinations)',
                'No duplicate action items exist',
                'Priority levels reflect actual urgency',
              ]
            },
            {
              title: 'Decisions', color: 'purple', items: [
                'All decisions reflect what was formally agreed',
                'No contradictory decisions appear',
                'Decision-makers are correctly attributed',
                'Tentative decisions are marked as such',
              ]
            },
            {
              title: 'Accuracy & Distribution', color: 'orange', items: [
                'All [VERIFY] flags have been resolved',
                'Technical terms and product names are correct',
                'Numbers, dates, and metrics match the transcript',
                'Confidential information reviewed before distribution',
                'All participants will receive a copy',
              ]
            },
          ].map((section) => (
            <div key={section.title} className={cn(
              'rounded-xl border p-4',
              section.color === 'blue' ? 'border-blue-200 bg-blue-50' :
              section.color === 'green' ? 'border-emerald-200 bg-emerald-50' :
              section.color === 'purple' ? 'border-violet-200 bg-violet-50' :
              'border-orange-200 bg-orange-50'
            )}>
              <h3 className={cn(
                'text-sm font-bold mb-3',
                section.color === 'blue' ? 'text-blue-800' :
                section.color === 'green' ? 'text-emerald-800' :
                section.color === 'purple' ? 'text-violet-800' :
                'text-orange-800'
              )}>
                {section.title}
              </h3>
              <ul className="space-y-1.5">
                {section.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="flex-shrink-0 w-4 h-4 rounded border-2 border-current opacity-40 mt-0.5" />
                    <span className={cn(
                      'text-xs leading-relaxed',
                      section.color === 'blue' ? 'text-blue-800' :
                      section.color === 'green' ? 'text-emerald-800' :
                      section.color === 'purple' ? 'text-violet-800' :
                      'text-orange-800'
                    )}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Tools Used */}
      <div>
        <h2 className="text-lg font-bold text-slate-900 mb-1">🛠️ Tools Used</h2>
        <p className="text-sm text-slate-500 mb-4">100% no-code — browser-based AI tools only</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50 p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white font-bold text-lg">N</div>
              <div>
                <h3 className="font-bold text-emerald-900">NotebookLM</h3>
                <p className="text-xs text-emerald-700">by Google</p>
              </div>
            </div>
            <p className="text-xs text-emerald-800 mb-3">Handles Steps 1 & 2: transcript ingestion and structured information extraction. Grounds all AI responses in your source document, preventing hallucination.</p>
            <div className="flex flex-wrap gap-1.5">
              {['Steps 1–2', 'Free', 'No-Code', 'Source-grounded'].map(t => (
                <span key={t} className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full border border-emerald-200">{t}</span>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-violet-200 bg-gradient-to-br from-violet-50 to-purple-50 p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg">G</div>
              <div>
                <h3 className="font-bold text-violet-900">ChatGPT (GPT-4o)</h3>
                <p className="text-xs text-violet-700">by OpenAI</p>
              </div>
            </div>
            <p className="text-xs text-violet-800 mb-3">Handles Steps 3–5: document generation, quality review, and export formatting. Produces professional meeting minutes with consistent structure and tone.</p>
            <div className="flex flex-wrap gap-1.5">
              {['Steps 3–5', 'Free/Plus', 'No-Code', 'GPT-4o recommended'].map(t => (
                <span key={t} className="text-xs bg-violet-100 text-violet-700 px-2 py-0.5 rounded-full border border-violet-200">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Image Viewer ──────────────────────────────────────────────────────────────
function ImageViewer({ src }: { src: string }) {
  return (
    <div className="flex items-center justify-center min-h-[400px] bg-slate-50 rounded-xl border border-slate-200 p-6">
      <img src={src} alt="Workflow Diagram" className="max-w-full rounded-xl shadow-lg" />
    </div>
  );
}

// ─── Placeholder Viewer ────────────────────────────────────────────────────────
function BinaryFileViewer({ node }: { node: FileNode }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] gap-4 text-center">
      <div className="text-6xl">{node.icon}</div>
      <div>
        <h3 className="text-lg font-bold text-slate-800">{node.name}</h3>
        <p className="text-sm text-slate-500 mt-1">
          Binary file — preview not available in this viewer.
        </p>
        <p className="text-xs text-slate-400 mt-2">
          This file is generated by the AI workflow and saved to the <code className="bg-slate-100 px-1 rounded">/outputs/</code> folder.
        </p>
      </div>
      <div className="bg-slate-100 rounded-xl px-6 py-4 text-left max-w-md">
        <p className="text-xs font-semibold text-slate-600 mb-2">How to generate this file:</p>
        <ol className="text-xs text-slate-500 space-y-1 list-decimal list-inside">
          <li>Complete Steps 1–4 of the workflow</li>
          <li>Run the export prompt (Step 5)</li>
          <li>Paste Markdown output into Google Docs</li>
          <li>File → Download → {node.name.endsWith('.pdf') ? 'PDF Document (.pdf)' : 'Microsoft Word (.docx)'}</li>
        </ol>
      </div>
    </div>
  );
}

// ─── License Viewer ────────────────────────────────────────────────────────────
function LicenseViewer() {
  return (
    <div className="prose prose-sm max-w-none">
      <h1 className="text-xl font-bold text-slate-900 border-b pb-3 mb-6">MIT License</h1>
      <div className="bg-slate-50 rounded-xl border border-slate-200 p-6 font-mono text-xs text-slate-700 leading-relaxed whitespace-pre-wrap">
{`MIT License

Copyright (c) 2024 [Your Name]

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`}
      </div>
    </div>
  );
}

// ─── Main App ──────────────────────────────────────────────────────────────────
export default function App() {
  const [selectedNode, setSelectedNode] = useState<FileNode | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleSelect = useCallback((node: FileNode) => {
    setSelectedNode(node);
  }, []);

  const renderContent = () => {
    if (!selectedNode) {
      return <WorkflowOverview />;
    }

    if (selectedNode.id === 'diagram') {
      return <ImageViewer src="/workflow-diagram.png" />;
    }

    if (selectedNode.id === 'license') {
      return <LicenseViewer />;
    }

    if (selectedNode.id === 'output2' || selectedNode.id === 'output3') {
      return <BinaryFileViewer node={selectedNode} />;
    }

    if (selectedNode.content) {
      return <MarkdownViewer content={selectedNode.content} />;
    }

    return (
      <div className="flex items-center justify-center min-h-[300px] text-slate-400">
        <p>No preview available for this file.</p>
      </div>
    );
  };

  const getBreadcrumb = () => {
    if (!selectedNode) return ['ai-meeting-notes-automation'];
    const crumbs = ['ai-meeting-notes-automation'];
    const inPrompts = ['prompt1', 'prompt2', 'prompt3', 'prompt4', 'prompt5'].includes(selectedNode.id);
    const inRuns = ['run01', 'run02', 'run03', 'run04', 'run05'].includes(selectedNode.id);
    const inOutputs = ['output1', 'output2', 'output3'].includes(selectedNode.id);
    if (inPrompts) crumbs.push('prompts');
    if (inRuns) crumbs.push('runs');
    if (inOutputs) crumbs.push('outputs');
    crumbs.push(selectedNode.name);
    return crumbs;
  };

  return (
    <div className="flex h-screen bg-slate-100 overflow-hidden">
      {/* Sidebar */}
      <aside className={cn(
        'flex-shrink-0 bg-slate-900 flex flex-col transition-all duration-300 overflow-hidden',
        sidebarOpen ? 'w-64' : 'w-0'
      )}>
        {/* Sidebar Header */}
        <div className="flex-shrink-0 p-3 border-b border-slate-700">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-6 h-6 rounded bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white text-xs font-bold">AI</div>
            <span className="text-slate-200 text-xs font-bold truncate">AI Meeting Notes</span>
          </div>
          <div className="flex gap-1.5">
            <span className="text-xs bg-blue-600/30 text-blue-300 border border-blue-500/30 px-2 py-0.5 rounded-full">FL-04</span>
            <span className="text-xs bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full">v2.0.0</span>
          </div>
        </div>

        {/* Branch indicator */}
        <div className="flex-shrink-0 px-3 py-2 border-b border-slate-800 flex items-center gap-1.5">
          <span className="text-slate-400 text-xs">⎇</span>
          <span className="text-slate-400 text-xs font-mono">main</span>
        </div>

        {/* File Tree */}
        <div className="flex-1 overflow-y-auto p-2 space-y-0.5">
          <button
            onClick={() => setSelectedNode(null)}
            className={cn(
              'w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-left text-sm transition-all',
              !selectedNode ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-700 hover:text-white'
            )}
          >
            <span className="text-base">🏠</span>
            <span className="text-xs font-mono flex-1">Overview</span>
            <span className="text-[10px] bg-blue-500/30 text-blue-300 px-1.5 py-0.5 rounded-full">Home</span>
          </button>
          {fileTree.map((node) => (
            <FileTreeItem
              key={node.id}
              node={node}
              selectedId={selectedNode?.id || null}
              onSelect={handleSelect}
            />
          ))}
        </div>

        {/* Sidebar Footer */}
        <div className="flex-shrink-0 p-3 border-t border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs text-slate-400">5 prompts · 5 runs · 1 output</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="flex-shrink-0 bg-white border-b border-slate-200 px-4 py-2.5 flex items-center gap-3 shadow-sm">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-colors flex-shrink-0"
            aria-label="Toggle sidebar"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Breadcrumb */}
          <nav className="flex items-center gap-1 min-w-0 flex-1">
            {getBreadcrumb().map((crumb, i, arr) => (
              <span key={i} className="flex items-center gap-1 min-w-0">
                {i > 0 && <span className="text-slate-300 text-sm flex-shrink-0">/</span>}
                <span className={cn(
                  'text-xs font-mono truncate',
                  i === arr.length - 1 ? 'text-slate-800 font-semibold' : 'text-slate-400'
                )}>
                  {crumb}
                </span>
              </span>
            ))}
          </nav>

          {/* Right badges */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              NotebookLM
            </span>
            <span className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-full">
              <span className="w-2 h-2 rounded-full bg-violet-500" />
              ChatGPT
            </span>
            <span className="text-xs font-semibold bg-blue-100 text-blue-700 border border-blue-200 px-2.5 py-1 rounded-full">
              FL-04
            </span>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto px-6 py-8">
            {renderContent()}
          </div>
        </main>

        {/* Status Bar */}
        <footer className="flex-shrink-0 bg-slate-800 text-slate-400 px-4 py-1 flex items-center gap-4 text-xs">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            AI Meeting Notes Automation — FL-04
          </span>
          <span className="hidden sm:inline">General AI Fluency Track</span>
          <span className="hidden md:inline">|</span>
          <span className="hidden md:inline">No-Code · NotebookLM + ChatGPT · v2.0.0</span>
          <span className="ml-auto">5 workflow steps · 5 runs completed</span>
        </footer>
      </div>
    </div>
  );
}
