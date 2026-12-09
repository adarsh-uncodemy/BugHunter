import { useEffect, useMemo, useState } from 'react'
import {
  Activity, AlertCircle, AlertTriangle, ArrowDownRight, ArrowRight, ArrowUpRight,
  Bell, Bug, Check, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight,
  CircleHelp, Clock3, Code2, Command, Download, ExternalLink, Eye, FileCheck2,
  FileClock, Filter, Gauge, Globe2, LayoutDashboard, LifeBuoy, ListChecks,
  LoaderCircle, LockKeyhole, Menu, MoreHorizontal, Play, Plus, Search, Settings,
  ShieldAlert, ShieldCheck, SlidersHorizontal, Sparkles, Target, Terminal,
  Trash2, X, Zap, Pencil, PlayCircle, Save,
} from 'lucide-react'

const initialIssues = [
  { id: 'BH-1042', title: 'Primary CTA is not clickable on mobile', page: '/pricing', severity: 'Critical', type: 'Functional', status: 'Open', browser: 'Chrome · Android', found: '2 min ago', selector: 'button.primary-cta', description: 'The primary call-to-action overlaps the sticky navigation on narrow screens. Taps are intercepted by the navigation layer, preventing users from continuing.' },
  { id: 'BH-1041', title: 'Product image is missing alternative text', page: '/products/desk-lamp', severity: 'Medium', type: 'Accessibility', status: 'Open', browser: 'Chrome · Desktop', found: '18 min ago', selector: 'img.product-gallery__main', description: 'The product image does not include a descriptive alt attribute. Screen readers may announce the image filename or skip its context.' },
  { id: 'BH-1039', title: 'Checkout form accepts an invalid email', page: '/checkout', severity: 'High', type: 'Functional', status: 'In progress', browser: 'Firefox · Desktop', found: '1 hr ago', selector: 'input[name="email"]', description: 'The checkout flow proceeds with an invalid email address. Add client-side validation and repeat validation on the server.' },
  { id: 'BH-1037', title: 'Navigation menu shifts content on hover', page: '/', severity: 'Low', type: 'UI', status: 'Resolved', browser: 'Edge · Desktop', found: 'Yesterday', selector: 'header .nav-menu', description: 'The menu changes the header height when opened, causing a visible layout shift. Reserve a consistent header height.' },
  { id: 'BH-1034', title: 'Password visibility control has no label', page: '/login', severity: 'Medium', type: 'Accessibility', status: 'Open', browser: 'Safari · iOS', found: 'Yesterday', selector: 'button.password-toggle', description: 'The password visibility icon button has no accessible name. Add an aria-label that reflects the current action.' },
  { id: 'BH-1031', title: 'API error is not shown to the user', page: '/account', severity: 'High', type: 'Functional', status: 'In progress', browser: 'Chrome · Desktop', found: '2 days ago', selector: '.account-save', description: 'When the save request fails, the interface remains in a loading state without displaying an error or recovery action.' },
]

const initialScans = [
  { id: 'SC-0284', url: 'https://shopverse.demo', date: 'Today, 10:42 AM', status: 'Completed', pages: 24, bugs: 8, duration: '01:42', score: 86, kind: 'Full scan' },
  { id: 'SC-0283', url: 'https://acme-store.demo', date: 'Today, 09:18 AM', status: 'Completed', pages: 18, bugs: 3, duration: '00:58', score: 94, kind: 'UI scan' },
  { id: 'SC-0282', url: 'https://workspace.demo', date: 'Yesterday, 04:36 PM', status: 'Completed', pages: 31, bugs: 12, duration: '02:16', score: 72, kind: 'Full scan' },
  { id: 'SC-0281', url: 'https://finpilot.demo', date: 'Yesterday, 11:05 AM', status: 'Failed', pages: 0, bugs: 0, duration: '00:12', score: null, kind: 'Functional' },
]

const initialTestCases = [
  { id: 'TC-001', name: 'Homepage loads successfully', category: 'Smoke', page: '/', last: 'Passed', duration: '1.2s' },
  { id: 'TC-002', name: 'Navigation links open correct pages', category: 'Navigation', page: 'Global', last: 'Passed', duration: '2.8s' },
  { id: 'TC-003', name: 'Sign-in form validates required fields', category: 'Forms', page: '/login', last: 'Failed', duration: '1.6s' },
  { id: 'TC-004', name: 'Primary buttons respond to click', category: 'Interaction', page: 'Global', last: 'Failed', duration: '3.1s' },
  { id: 'TC-005', name: 'Images load without broken sources', category: 'Visual', page: 'Global', last: 'Passed', duration: '4.4s' },
  { id: 'TC-006', name: 'Layout adapts to mobile viewport', category: 'Responsive', page: 'Global', last: 'Passed', duration: '5.2s' },
  { id: 'TC-007', name: 'Checkout completes with valid details', category: 'E-commerce', page: '/checkout', last: 'Not run', duration: '—' },
]

const navGroups = [
  { label: 'Workspace', items: [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'new-scan', label: 'New scan', icon: Target, tag: 'NEW' },
    { id: 'issues', label: 'Bug reports', icon: Bug, count: '8' },
    { id: 'test-cases', label: 'Test cases', icon: ListChecks },
  ]},
  { label: 'Insights', items: [
    { id: 'history', label: 'Scan history', icon: FileClock },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]},
]

const severityClass = (severity) => severity.toLowerCase()
const statusClass = (status) => status.toLowerCase().replaceAll(' ', '-')
const formatUrl = (value) => value.trim().replace(/\/$/, '')

function useStoredState(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = window.localStorage.getItem(key)
      return saved ? JSON.parse(saved) : initialValue
    } catch {
      return initialValue
    }
  })
  useEffect(() => {
    try { window.localStorage.setItem(key, JSON.stringify(value)) } catch { /* storage may be unavailable */ }
  }, [key, value])
  return [value, setValue]
}

function App() {
  const [activePage, setActivePage] = useState('overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [issues, setIssues] = useStoredState('bughunter-issues', initialIssues)
  const [scans, setScans] = useStoredState('bughunter-scans', initialScans)
  const [testCases, setTestCases] = useStoredState('bughunter-test-cases', initialTestCases)
  const [scanUrl, setScanUrl] = useState('https://shopverse.demo')
  const [scanType, setScanType] = useState('Full website scan')
  const [scanOptions, setScanOptions] = useState({ responsive: true, accessibility: true, interactions: true, brokenLinks: true })
  const [scanState, setScanState] = useState('idle')
  const [scanProgress, setScanProgress] = useState(0)
  const [scanStage, setScanStage] = useState('Preparing browser environment')
  const [activeScanUrl, setActiveScanUrl] = useState('')
  const [scanError, setScanError] = useState('')
  const [selectedIssue, setSelectedIssue] = useState(null)
  const [issueFilter, setIssueFilter] = useState('All')
  const [issueSearch, setIssueSearch] = useState('')
  const [testFilter, setTestFilter] = useState('All')
  const [toast, setToast] = useState('')
  const [settings, setSettings] = useStoredState('bughunter-settings', { emailAlerts: true, autoRetry: false, screenshotEvidence: true, darkMode: false })
  const [lastScanResult, setLastScanResult] = useState(null)
  const [testCaseEditor, setTestCaseEditor] = useState(null)
  const [commandOpen, setCommandOpen] = useState(false)
  const [commandQuery, setCommandQuery] = useState('')
  const [notificationsOpen, setNotificationsOpen] = useState(false)

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(''), 2800)
    return () => clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    const handleShortcut = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setCommandOpen(true)
      }
      if (event.key === 'Escape') {
        setCommandOpen(false)
        setNotificationsOpen(false)
      }
    }
    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [])

  useEffect(() => {
    if (scanState !== 'running') return
    const stages = [
      { at: 12, label: 'Preparing demo scan session' },
      { at: 28, label: 'Mapping sample page routes' },
      { at: 48, label: 'Simulating layout and responsiveness checks' },
      { at: 68, label: 'Simulating interaction test cases' },
      { at: 86, label: 'Preparing sample accessibility findings' },
      { at: 100, label: 'Preparing demo report' },
    ]
    let completionTimeout
    const timer = setInterval(() => {
      setScanProgress((prev) => {
        const next = Math.min(prev + 2, 100)
        const current = [...stages].reverse().find((stage) => next >= stage.at)
        if (current) setScanStage(current.label)
        if (next >= 100) {
          clearInterval(timer)
          completionTimeout = window.setTimeout(() => finishScan(), 450)
        }
        return next
      })
    }, 90)
    return () => { clearInterval(timer); if (completionTimeout) clearTimeout(completionTimeout) }
  }, [scanState])

  function finishScan() {
    const nextScanNumber = scans.reduce((max, scan) => Math.max(max, Number(String(scan.id).split('-')[1]) || 0), 0) + 1
    const nextIssueNumber = issues.reduce((max, issue) => Math.max(max, Number(String(issue.id).split('-')[1]) || 0), 0) + 1
    const pages = scanType === 'UI only' ? 12 : scanType === 'Functional' ? 18 : 24
    const templates = [
      { title: 'Button has insufficient color contrast', page: '/contact', severity: 'Medium', type: 'Accessibility', selector: 'button.submit-button', description: 'The button label may not meet the recommended contrast ratio against its background. Increase foreground/background contrast to improve readability.' },
      { title: 'Footer link points to a missing page', page: '/about', severity: 'High', type: 'Functional', selector: 'footer a[href="/careers"]', description: 'A footer link appears to navigate to a route that may return a not-found response. Confirm the destination or create the missing page.' },
      { title: 'Checkout form accepts an invalid email', page: '/checkout', severity: 'High', type: 'Functional', selector: 'input[name="email"]', description: 'The checkout form may accept a malformed email address. Add input validation and verify the value on the server.' },
      { title: 'Image is missing alternative text', page: '/products', severity: 'Medium', type: 'Accessibility', selector: 'img.product-image', description: 'An image appears to be missing descriptive alternative text for screen-reader users.' },
      { title: 'Horizontal overflow on narrow viewport', page: '/', severity: 'Low', type: 'UI', selector: 'main.content', description: 'The page may overflow horizontally at a narrow viewport. Review fixed-width elements and responsive styles.' },
      { title: 'Form field may not have an associated label', page: '/contact', severity: 'High', type: 'Accessibility', selector: 'input[name="email"]', description: 'A form field appears to lack a programmatically associated label. Add a visible label or accessible name.' },
    ]
    const selectedTemplates = templates.filter((item) => {
      const matchesType = scanType === 'Full website scan'
        || (scanType === 'UI only' && ['UI', 'Accessibility'].includes(item.type))
        || (scanType === 'Functional' && item.type === 'Functional')
      const matchesOption = item.type === 'Accessibility' ? scanOptions.accessibility
        : item.type === 'UI' ? scanOptions.responsive
          : item.title.toLowerCase().includes('link') ? scanOptions.brokenLinks
            : item.type === 'Functional' ? scanOptions.interactions
              : true
      return matchesType && matchesOption
    })
    const findings = selectedTemplates.slice(0, 5).map((item, index) => ({
      ...item,
      id: `BH-${String(nextIssueNumber + index).padStart(4, '0')}`,
      status: 'Open',
      browser: 'Chrome · Desktop',
      found: 'Just now',
    }))
    const newScan = {
      id: `SC-${String(nextScanNumber).padStart(4, '0')}`,
      url: activeScanUrl,
      date: new Date().toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }),
      status: 'Completed',
      pages,
      bugs: findings.length,
      duration: '00:05',
      score: Math.max(55, 100 - findings.length * 3),
      kind: scanType,
    }
    setScans((prev) => [newScan, ...prev])
    setIssues((prev) => [...findings, ...prev])
    setLastScanResult(newScan)
    setScanState('done')
    setToast(`Demo scan completed — ${findings.length} sample issues added`)
  }

  function startScan(event) {
    event?.preventDefault()
    let normalized = scanUrl.trim()
    if (normalized && !/^https?:\/\//i.test(normalized)) normalized = `https://${normalized}`
    try {
      const parsed = new URL(normalized)
      if (!['http:', 'https:'].includes(parsed.protocol) || !parsed.hostname.includes('.') || parsed.username || parsed.password) throw new Error('Invalid URL')
      normalized = formatUrl(parsed.toString())
    } catch {
      setScanError('Enter a valid public website URL, such as https://example.com')
      return
    }
    setScanError('')
    setActiveScanUrl(normalized)
    setScanUrl(normalized)
    setScanProgress(0)
    setScanStage('Preparing browser environment')
    setScanState('running')
    setActivePage('new-scan')
  }

  function resetScan() {
    setScanState('idle')
    setScanProgress(0)
    setScanError('')
  }

  function exportReport() {
    const report = { generatedAt: new Date().toISOString(), product: 'BugHunter', mode: 'frontend demo data', scans, issues, testCases, settings }
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'bughunter-report.json'
    document.body.appendChild(anchor)
    anchor.click()
    anchor.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    setToast('Report exported successfully')
  }

  function saveTestCase(formData) {
    if (formData.id) {
      setTestCases((prev) => prev.map((test) => test.id === formData.id ? { ...test, ...formData } : test))
      setToast('Test case updated')
    } else {
      const nextNumber = testCases.reduce((max, test) => Math.max(max, Number(String(test.id).split('-')[1]) || 0), 0) + 1
      setTestCases((prev) => [{ ...formData, id: `TC-${String(nextNumber).padStart(3, '0')}`, last: 'Not run', duration: '—' }, ...prev])
      setToast('Test case created')
    }
    setTestCaseEditor(null)
  }

  function runTestCase(id) {
    setTestCases((prev) => prev.map((test) => test.id === id ? { ...test, last: 'Passed', duration: '0.9s', runAt: 'Just now' } : test))
    setToast('Demo test run completed: Passed')
  }

  function deleteTestCase(id) {
    const test = testCases.find((item) => item.id === id)
    if (!test || !window.confirm(`Delete "${test.name}"? This cannot be undone.`)) return
    setTestCases((prev) => prev.filter((item) => item.id !== id))
    setToast('Test case deleted')
  }

  function cancelScan() {
    setScanState('idle')
    setScanProgress(0)
    setToast('Demo scan cancelled')
  }

  function updateIssueStatus(id, status) {
    setIssues((prev) => prev.map((issue) => issue.id === id ? { ...issue, status } : issue))
    setSelectedIssue((prev) => prev?.id === id ? { ...prev, status } : prev)
    setToast(`Issue marked as ${status.toLowerCase()}`)
  }

  const openIssues = issues.filter((issue) => issue.status !== 'Resolved').length
  const filteredIssues = useMemo(() => issues.filter((issue) => {
    const matchesFilter = issueFilter === 'All' || issue.severity === issueFilter || issue.status === issueFilter
    const q = issueSearch.toLowerCase()
    const matchesSearch = !q || `${issue.id} ${issue.title} ${issue.page} ${issue.type}`.toLowerCase().includes(q)
    return matchesFilter && matchesSearch
  }), [issues, issueFilter, issueSearch])

  const pageTitles = {
    overview: ['Overview', 'Here’s what’s happening across your website tests.'],
    'new-scan': ['New website scan', 'Run intelligent checks against any website.'],
    issues: ['Bug reports', 'Review, prioritize, and resolve detected issues.'],
    'test-cases': ['Test cases', 'Manage the checks BugHunter runs on your website.'],
    history: ['Scan history', 'A complete record of your website testing activity.'],
    settings: ['Settings', 'Configure your workspace and testing preferences.'],
  }

  const navigate = (page) => { if (page === 'new-scan' && scanState === 'done') resetScan(); setActivePage(page); setSidebarOpen(false) }

  return (
    <div className={`app-shell ${settings.darkMode ? 'dark-mode' : ''}`}>
      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="brand-row">
          <div className="brand-mark"><Bug size={21} strokeWidth={2.6} /></div>
          <span className="brand-name">bug<span>hunter</span></span>
          <button className="sidebar-close icon-button" onClick={() => setSidebarOpen(false)} aria-label="Close navigation"><X size={18} /></button>
        </div>
        <div className="workspace-switcher">
          <div className="workspace-avatar">S</div>
          <div className="workspace-copy"><strong>Studio workspace</strong><span>Free plan</span></div>
          <ChevronDown size={15} className="muted-icon" />
        </div>
        <nav className="side-nav">
          {navGroups.map((group) => (
            <div className="nav-group" key={group.label}>
              <div className="nav-label">{group.label}</div>
              {group.items.map(({ id, label, icon: Icon, count, tag }) => (
                <button key={id} className={`nav-item ${activePage === id ? 'active' : ''}`} onClick={() => navigate(id)}>
                  <Icon size={18} strokeWidth={activePage === id ? 2.4 : 2} />
                  <span>{label}</span>
                  {count && <span className="nav-count">{openIssues}</span>}
                  {tag && <span className="nav-tag">{tag}</span>}
                </button>
              ))}
            </div>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <div className="upgrade-icon"><Sparkles size={16} /></div>
            <strong>Level up your testing</strong>
            <p>Unlock unlimited scans and advanced insights.</p>
            <button onClick={() => setToast('Pro plan checkout is not connected in this frontend demo.')}>Explore Pro <ArrowRight size={14} /></button>
          </div>
          <button className="nav-item support-link" onClick={() => setToast('Help: create a scan, review issues, and manage test cases from the sidebar.')}><LifeBuoy size={18} /><span>Help & support</span><ExternalLink size={13} className="support-external" /></button>
          <div className="profile-row">
            <div className="profile-avatar">PS</div>
            <div className="profile-copy"><strong>Prasang Singh</strong><span>Owner</span></div>
            <MoreHorizontal size={19} className="muted-icon" />
          </div>
        </div>
      </aside>

      {sidebarOpen && <button className="mobile-scrim" onClick={() => setSidebarOpen(false)} aria-label="Close menu" />}

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="mobile-menu icon-button" onClick={() => setSidebarOpen(true)} aria-label="Open navigation"><Menu size={20} /></button>
            <div className="breadcrumb"><span>Workspace</span><ChevronRight size={14} /><strong>{pageTitles[activePage][0]}</strong></div>
          </div>
          <div className="topbar-actions">
            <button className="command-search" onClick={() => setCommandOpen(true)}><Search size={16} /><span>Search pages and actions...</span><kbd><Command size={11} /> K</kbd></button>
            <div className="notification-wrap">
              <button className="icon-button notification-button" onClick={() => setNotificationsOpen((open) => !open)} aria-label="Notifications" aria-expanded={notificationsOpen}><Bell size={18} /><i /></button>
              {notificationsOpen && <div className="notification-popover"><div className="popover-heading"><strong>Notifications</strong><button onClick={() => setNotificationsOpen(false)} aria-label="Close notifications"><X size={14} /></button></div>{issues.slice(0, 3).map((issue) => <button className="notification-item" key={issue.id} onClick={() => { setSelectedIssue(issue); setNotificationsOpen(false) }}><span className={`issue-symbol ${severityClass(issue.severity)}`}><Bug size={14} /></span><span><strong>{issue.title}</strong><small>{issue.id} · {issue.found}</small></span></button>)}{issues.length === 0 && <p className="popover-empty">No issues to review yet.</p>}<button className="notification-view" onClick={() => { navigate('issues'); setNotificationsOpen(false) }}>View all bug reports <ArrowRight size={13} /></button></div>}
            </div>
            <div className="topbar-avatar">PS</div>
          </div>
        </header>

        <div className="page-content">
          <div className="page-heading">
            <div><div className="eyebrow"><span className="live-dot" /> INTELLIGENT TESTING PLATFORM</div><h1>{pageTitles[activePage][0]}</h1><p>{pageTitles[activePage][1]}</p></div>
            <div className="heading-actions">
              <button className="button button-secondary" onClick={exportReport}><Download size={16} /> Export report</button>
              <button className="button button-primary" onClick={() => navigate('new-scan')}><Plus size={17} /> New scan</button>
            </div>
          </div>

          {activePage === 'overview' && <Overview scans={scans} issues={issues} openIssues={openIssues} onNavigate={navigate} onSelectIssue={setSelectedIssue} onStartScan={() => navigate('new-scan')} />}
          {activePage === 'new-scan' && <NewScan url={scanUrl} setUrl={setScanUrl} scanType={scanType} setScanType={setScanType} options={scanOptions} setOptions={setScanOptions} error={scanError} scanState={scanState} progress={scanProgress} stage={scanStage} activeUrl={activeScanUrl} onSubmit={startScan} onReset={resetScan} onCancel={cancelScan} lastResult={lastScanResult} onViewIssues={() => navigate('issues')} />}
          {activePage === 'issues' && <IssuesPage issues={filteredIssues} filter={issueFilter} setFilter={setIssueFilter} search={issueSearch} setSearch={setIssueSearch} onSelect={setSelectedIssue} onUpdate={updateIssueStatus} />}
          {activePage === 'test-cases' && <TestCasesPage cases={testCases} filter={testFilter} setFilter={setTestFilter} onAdd={() => setTestCaseEditor({ name: '', category: 'Functional', page: '/', description: '' })} onEdit={(test) => setTestCaseEditor({ ...test })} onDelete={deleteTestCase} onRun={runTestCase} />}
          {activePage === 'history' && <HistoryPage scans={scans} onViewIssues={() => navigate('issues')} onExport={exportReport} />}
          {activePage === 'settings' && <SettingsPage settings={settings} setSettings={setSettings} onToast={setToast} />}

          <footer className="page-footer"><span>© 2026 BugHunter. Built for better websites.</span><div><span className="footer-status"><i /> All systems operational</span><span>v1.0.0</span></div></footer>
        </div>
      </main>

      {selectedIssue && <IssueModal issue={selectedIssue} onClose={() => setSelectedIssue(null)} onUpdate={updateIssueStatus} onToast={setToast} />}
      {testCaseEditor && <TestCaseEditor initial={testCaseEditor} onClose={() => setTestCaseEditor(null)} onSave={saveTestCase} />}
      {commandOpen && <CommandPalette query={commandQuery} setQuery={setCommandQuery} onClose={() => { setCommandOpen(false); setCommandQuery('') }} onNavigate={(page) => { navigate(page); setCommandOpen(false); setCommandQuery('') }} />}
      {toast && <div className="toast"><CheckCircle2 size={17} />{toast}<button onClick={() => setToast('')} aria-label="Dismiss"><X size={14} /></button></div>}
    </div>
  )
}

function Overview({ scans, issues, openIssues, onNavigate, onSelectIssue, onStartScan }) {
  const completed = scans.filter((scan) => scan.status === 'Completed').length
  const critical = issues.filter((issue) => issue.severity === 'Critical' && issue.status !== 'Resolved').length
  const recentIssues = issues.slice(0, 4)
  const websitesTested = new Set(scans.map((scan) => scan.url)).size
  const totalFindings = scans.reduce((total, scan) => total + Number(scan.bugs || 0), 0)
  const scoredScans = scans.filter((scan) => Number.isFinite(scan.score))
  const averageScore = scoredScans.length ? Math.round(scoredScans.reduce((total, scan) => total + scan.score, 0) / scoredScans.length) : 0
  const chartDates = Array.from({ length: 7 }, (_, index) => { const date = new Date(); date.setHours(0, 0, 0, 0); date.setDate(date.getDate() - (6 - index)); return date })
  return (
    <>
      <section className="welcome-banner">
        <div className="welcome-content"><div className="welcome-chip"><Sparkles size={13} /> YOUR TESTING OVERVIEW</div><h2>Ship confidently.<br /><em>Catch bugs before users do.</em></h2><p>Explore a complete testing workflow, review example findings, and manage test cases in this interactive frontend preview.</p><button className="button button-white" onClick={onStartScan}><Play size={15} fill="currentColor" /> Start a new scan <ArrowRight size={15} /></button></div>
        <div className="banner-art"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="art-circle"><Bug size={56} strokeWidth={1.4} /></div><div className="float-card float-card-top"><ShieldCheck size={16} /><span>Site protected</span><i /></div><div className="float-card float-card-bottom"><Activity size={16} /><div><b>98.2%</b><small>Test reliability</small></div></div><div className="spark spark-one">✳</div><div className="spark spark-two">✦</div></div>
      </section>

      <section className="stats-grid">
        <StatCard icon={Globe2} label="Websites tested" value={String(websitesTested)} change={`${completed} completed scans`} trend="up" foot="Unique website URLs" tone="orange" />
        <StatCard icon={Bug} label="Bugs detected" value={String(totalFindings)} change={`${issues.length} report records`} trend="down" foot="From completed scan runs" tone="red" />
        <StatCard icon={ShieldAlert} label="Open issues" value={String(openIssues).padStart(2, '0')} change={`${critical} critical`} trend="down" foot="Needs your attention" tone="purple" />
        <StatCard icon={Gauge} label="Quality score" value={String(averageScore)} suffix="/100" change="Average score" trend="up" foot="Across scored scans" tone="green" />
      </section>

      <div className="content-grid overview-grid">
        <section className="panel scan-activity-panel">
          <div className="panel-header"><div><h3>Scan activity</h3><p>Website checks over the last 7 days</p></div><button className="select-like" onClick={() => onNavigate('history')}>View scan history <ArrowRight size={14} /></button></div>
          <div className="chart-summary"><div><strong>{scans.length}</strong><span>Total scans</span></div><div className="chart-legend"><span><i className="legend-orange" /> Successful</span><span><i className="legend-light" /> Issues found</span></div></div>
          <ActivityChart scans={scans} dates={chartDates} />
          <div className="chart-days">{chartDates.map((date) => <span key={date.toISOString()}>{date.toLocaleDateString([], { weekday: 'short' })}</span>)}</div>
        </section>
        <section className="panel health-panel">
          <div className="panel-header"><div><h3>Website health</h3><p>Overall quality breakdown</p></div><button className="more-button" aria-label="Open settings" onClick={() => onNavigate('settings')}><MoreHorizontal size={19} /></button></div>
          <div className="health-score"><div className="score-ring"><div><strong>{averageScore}</strong><span>{averageScore >= 90 ? 'Excellent' : averageScore >= 75 ? 'Good' : 'Needs work'}</span></div></div><div className="health-score-copy"><strong>{averageScore >= 85 ? 'Your tested websites are in good shape' : 'There are improvements to make'}</strong><p>Score is calculated from completed scan results.</p><span className="score-change"><Activity size={14} /> Based on {scoredScans.length} scored scans</span></div></div>
          <div className="health-breakdown"><HealthBar label="UI consistency" value={96} color="orange" /><HealthBar label="Functionality" value={88} color="green" /><HealthBar label="Accessibility" value={82} color="purple" /></div>
        </section>
      </div>

      <div className="content-grid lower-grid">
        <section className="panel issues-panel">
          <div className="panel-header"><div><h3>Recent bug reports <span className="mini-count">{issues.length}</span></h3><p>Latest issues detected by BugHunter</p></div><button className="text-link" onClick={() => onNavigate('issues')}>View all <ArrowRight size={14} /></button></div>
          <div className="issue-list compact-issue-list">{recentIssues.map((issue) => <button className="issue-row" key={issue.id} onClick={() => onSelectIssue(issue)}><span className={`issue-symbol ${severityClass(issue.severity)}`}><Bug size={16} /></span><span className="issue-main"><strong>{issue.title}</strong><small>{issue.id} <i /> {issue.page}</small></span><span className={`severity-pill ${severityClass(issue.severity)}`}>{issue.severity}</span><ChevronRight size={16} className="row-chevron" /></button>)}</div>
        </section>
        <section className="panel scans-panel">
          <div className="panel-header"><div><h3>Recent scans</h3><p>Your latest testing runs</p></div><button className="text-link" onClick={() => onNavigate('history')}>See history <ArrowRight size={14} /></button></div>
          <div className="scan-list">{scans.slice(0, 3).map((scan) => <div className="scan-mini-row" key={scan.id}><span className={`scan-mini-icon ${scan.status === 'Failed' ? 'failed' : ''}`}><Globe2 size={16} /></span><div className="scan-mini-main"><strong>{scan.url.replace('https://', '')}</strong><span>{scan.date}</span></div><div className="scan-mini-meta"><b className={scan.status === 'Failed' ? 'text-red' : 'text-green'}>{scan.status === 'Failed' ? 'Failed' : `${scan.bugs} bugs`}</b><span>{scan.duration}</span></div></div>)}</div>
          <button className="scan-again-button" onClick={onStartScan}><Plus size={15} /> Run another scan</button>
        </section>
      </div>
    </>
  )
}

function StatCard({ icon: Icon, label, value, suffix, change, trend, foot, tone }) {
  return <div className="stat-card"><div className="stat-top"><span className={`stat-icon ${tone}`}><Icon size={18} /></span><span className={`stat-change ${trend}`}>{trend === 'up' ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}{change}</span></div><div className="stat-value">{value}<small>{suffix}</small></div><div className="stat-label">{label}</div><div className="stat-foot">{foot}</div></div>
}

function ActivityChart({ scans, dates }) {
  const keyForDate = (date) => `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`
  const dayValues = dates.map((date) => {
    const matches = scans.filter((scan) => {
      let scanDate
      if (/^Today/i.test(scan.date)) scanDate = new Date()
      else if (/^Yesterday/i.test(scan.date)) { scanDate = new Date(); scanDate.setDate(scanDate.getDate() - 1) }
      else scanDate = new Date(scan.date)
      return !Number.isNaN(scanDate.getTime()) && keyForDate(scanDate) === keyForDate(date)
    })
    return { successful: matches.filter((scan) => scan.status === 'Completed').length, withIssues: matches.filter((scan) => Number(scan.bugs) > 0).length }
  })
  const maxValue = Math.max(1, ...dayValues.flatMap((item) => [item.successful, item.withIssues]))
  return <div className="activity-chart" aria-label="Bar chart showing scan activity for the last seven days">{dayValues.map((day, index) => <div className="chart-bar-group" key={keyForDate(dates[index])}><div className="chart-bar-stack"><i style={{ height: `${day.successful ? Math.max(6, day.successful / maxValue * 78) : 0}px`, opacity: day.successful ? 1 : 0 }} /><i style={{ height: `${day.withIssues ? Math.max(6, day.withIssues / maxValue * 78) : 0}px`, opacity: day.withIssues ? 1 : 0 }} /></div></div>)}</div>
}

function HealthBar({ label, value, color }) { return <div className="health-bar-row"><div><span>{label}</span><strong>{value}%</strong></div><div className="health-track"><i className={color} style={{ width: `${value}%` }} /></div></div> }

function NewScan({ url, setUrl, scanType, setScanType, options, setOptions, error, scanState, progress, stage, activeUrl, onSubmit, onReset, onCancel, lastResult, onViewIssues }) {
  const [advancedOpen, setAdvancedOpen] = useState(false)
  const choices = [
    { title: 'Full website scan', description: 'UI, interactions, accessibility & performance', icon: Sparkles, badge: 'RECOMMENDED' },
    { title: 'UI only', description: 'Visual layout, responsiveness & consistency', icon: Eye },
    { title: 'Functional', description: 'Links, buttons, forms & user flows', icon: Code2 },
  ]
  return (
    <div className="newscan-layout">
      <div className="newscan-main">
        {scanState === 'running' ? <div className="panel scan-progress-panel"><div className="progress-orb"><LoaderCircle size={34} className="spin" /></div><span className="eyebrow">SCAN IN PROGRESS</span><h2>Analyzing your website</h2><p>This is a local demo run with sample findings. Connect a browser-automation backend to inspect the live website.</p><div className="progress-url"><Globe2 size={16} /><span>{activeUrl}</span><span className="progress-live"><i /> DEMO</span></div><div className="progress-labels"><strong>{stage}</strong><b>{progress}%</b></div><div className="progress-track"><i style={{ width: `${progress}%` }} /></div><div className="progress-steps"><span className={progress >= 12 ? 'complete' : 'current'}><Check size={12} /> Session setup</span><span className={progress >= 48 ? 'complete' : progress >= 28 ? 'current' : ''}><Check size={12} /> Sample pages</span><span className={progress >= 86 ? 'complete' : progress >= 68 ? 'current' : ''}><Check size={12} /> Sample checks</span><span className={progress >= 100 ? 'complete' : ''}><Check size={12} /> Demo report</span></div><button className="button button-secondary progress-cancel" onClick={onCancel}>Cancel demo scan</button></div> : scanState === 'done' ? <div className="panel scan-done-panel"><div className="done-icon"><CheckCircle2 size={34} /></div><span className="eyebrow">SCAN COMPLETED</span><h2>Your scan is ready!</h2><p>The demo run for <strong>{activeUrl}</strong> is ready. Review the sample findings below.</p><div className="done-stats"><div><strong>{lastResult?.pages ?? 0}</strong><span>Pages in demo</span></div><div><strong className="text-orange">{lastResult?.bugs ?? 0}</strong><span>Sample issues</span></div><div><strong>{lastResult?.score ?? 0}<span className="score-small">/100</span></strong><span>Demo score</span></div></div><p className="demo-disclaimer">These are generated sample results, not findings from the entered website.</p><div className="done-actions"><button className="button button-primary" onClick={onViewIssues}>Review bug reports <ArrowRight size={15} /></button><button className="button button-secondary" onClick={onReset}>Start another scan</button></div></div> : <>
          <section className="panel scan-form-panel"><div className="form-panel-heading"><div className="section-icon orange-soft"><Target size={19} /></div><div><h3>Choose a website to test</h3><p>Enter the URL of the website you want BugHunter to analyze.</p></div></div><form onSubmit={onSubmit}><label className="field-label" htmlFor="website-url">Website URL</label><div className={`url-input-wrap ${error ? 'has-error' : ''}`}><Globe2 size={18} /><input id="website-url" type="text" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://example.com" /><span className="input-secure"><LockKeyhole size={12} /> URL</span></div>{error && <div className="field-error"><AlertCircle size={14} />{error}</div>}<div className="url-hint"><span> <CheckCircle2 size={13} /> URL preview supported</span><span> <ShieldCheck size={13} /> Live testing needs backend</span></div>
          <div className="form-divider" /><div className="field-label scan-type-label">Select scan type</div><div className="scan-type-grid">{choices.map(({ title, description, icon: Icon, badge }) => <button type="button" key={title} className={`scan-type-card ${scanType === title ? 'selected' : ''}`} onClick={() => setScanType(title)}><span className="scan-type-icon"><Icon size={18} /></span>{badge && <span className="recommended-tag">{badge}</span>}<strong>{title}</strong><small>{description}</small><span className="radio-dot"><i /></span></button>)}</div>
          <button className="advanced-toggle" type="button" onClick={() => setAdvancedOpen((v) => !v)}><SlidersHorizontal size={15} /> Advanced scan options <ChevronDown size={15} className={advancedOpen ? 'rotate' : ''} /></button>{advancedOpen && <div className="advanced-options">{Object.entries({ responsive: 'Responsive layout checks', accessibility: 'Accessibility checks', interactions: 'Button & form interactions', brokenLinks: 'Broken link detection' }).map(([key, label]) => <label className="check-option" key={key}><input type="checkbox" checked={options[key]} onChange={(e) => setOptions((prev) => ({ ...prev, [key]: e.target.checked }))} /><span className="custom-checkbox"><Check size={12} /></span><span>{label}</span></label>)}</div>}
          <div className="form-bottom"><div className="estimate"><Clock3 size={15} /><span>Demo duration: <strong>about 5 seconds</strong></span></div><button className="button button-primary start-scan-button" type="submit"><Play size={15} fill="currentColor" /> Start scanning <ArrowRight size={15} /></button></div></form></section>
          <div className="scan-note"><ShieldCheck size={17} /><span><strong>Frontend demo mode.</strong> This preview generates sample scan data locally; it does not contact or test the submitted website.</span></div>
        </>}
      </div>
      <aside className="newscan-aside"><div className="panel scan-info-panel"><div className="info-illustration"><div className="info-orbit" /><div className="info-icon"><Bug size={33} /></div><span className="info-star star-a">✦</span><span className="info-star star-b">✳</span></div><h3>What does BugHunter check?</h3><p>When connected to a browser-automation backend, these checks can explore your site like a real user.</p><div className="check-feature"><span><Eye size={16} /></span><div><strong>Visual & UI bugs</strong><small>Broken layouts, overlaps, spacing issues</small></div></div><div className="check-feature"><span><Zap size={16} /></span><div><strong>Functional bugs</strong><small>Unresponsive buttons, broken links, forms</small></div></div><div className="check-feature"><span><ShieldCheck size={16} /></span><div><strong>Accessibility</strong><small>Labels, contrast, and keyboard usability</small></div></div><div className="check-feature"><span><Gauge size={16} /></span><div><strong>Responsive design</strong><small>Desktop, tablet, and mobile layouts</small></div></div></div><div className="tip-card"><div><Sparkles size={16} /><strong>Pro tip</strong></div><p>Run scans after every major deployment to catch regressions early.</p></div></aside>
    </div>
  )
}

function IssuesPage({ issues, filter, setFilter, search, setSearch, onSelect, onUpdate }) {
  const filters = ['All', 'Critical', 'High', 'Medium', 'Low', 'Open', 'In progress', 'Resolved']
  return <section className="panel data-panel"><div className="data-toolbar"><div className="filter-tabs">{filters.map((item) => <button key={item} className={filter === item ? 'selected' : ''} onClick={() => setFilter(item)}>{item}</button>)}</div><div className="table-tools"><div className="table-search"><Search size={15} /><input placeholder="Search issues..." value={search} onChange={(e) => setSearch(e.target.value)} /></div><button className="button button-secondary button-compact" onClick={() => { setSearch(''); setFilter('All') }}><Filter size={14} /> Clear</button></div></div><div className="table-wrap"><table className="data-table"><thead><tr><th>Issue</th><th>Page</th><th>Severity</th><th>Type</th><th>Status</th><th>Found</th><th /></tr></thead><tbody>{issues.map((issue) => <tr key={issue.id}><td><button className="table-issue-link" onClick={() => onSelect(issue)}><span className={`issue-symbol ${severityClass(issue.severity)}`}><Bug size={15} /></span><span><strong>{issue.title}</strong><small>{issue.id}</small></span></button></td><td><code>{issue.page}</code></td><td><span className={`severity-pill ${severityClass(issue.severity)}`}>{issue.severity}</span></td><td><span className="type-label">{issue.type}</span></td><td><span className={`status-pill ${statusClass(issue.status)}`}><i />{issue.status}</span></td><td className="found-cell">{issue.found}</td><td><button className="row-action" onClick={() => onSelect(issue)} aria-label="View issue"><ChevronRight size={16} /></button></td></tr>)}</tbody></table>{issues.length === 0 && <div className="empty-state"><Search size={24} /><strong>No issues found</strong><span>Try changing your filters or search term.</span></div>}</div><div className="table-footer"><span>Showing <strong>{issues.length}</strong> matching issues</span><span className="subtle-text">All matching results displayed</span></div></section>
}

function TestCasesPage({ cases, filter, setFilter, onAdd, onEdit, onDelete, onRun }) {
  const filtered = cases.filter((test) => filter === 'All' || test.last === filter)
  const counts = {
    Passed: cases.filter((test) => test.last === 'Passed').length,
    Failed: cases.filter((test) => test.last === 'Failed').length,
    'Not run': cases.filter((test) => test.last === 'Not run').length,
  }
  return <section className="panel data-panel">
    <div className="testcase-intro"><div><h3>Automated test library</h3><p>Create, edit, run, and remove your local demo test cases.</p></div><button className="button button-primary" onClick={onAdd}><Plus size={15} /> Add test case</button></div>
    <div className="test-summary"><div><span className="summary-symbol green"><CheckCircle2 size={17} /></span><div><strong>{counts.Passed}</strong><small>Passed</small></div></div><div><span className="summary-symbol red"><AlertCircle size={17} /></span><div><strong>{counts.Failed}</strong><small>Failed</small></div></div><div><span className="summary-symbol gray"><Clock3 size={17} /></span><div><strong>{counts['Not run']}</strong><small>Not run</small></div></div><div><span className="summary-symbol orange"><ListChecks size={17} /></span><div><strong>{cases.length}</strong><small>Total tests</small></div></div></div>
    <div className="data-toolbar testcase-toolbar"><div className="filter-tabs">{['All', 'Passed', 'Failed', 'Not run'].map((item) => <button key={item} className={filter === item ? 'selected' : ''} onClick={() => setFilter(item)}>{item}</button>)}</div><span className="subtle-text"><Activity size={14} /> Demo test runner · local results</span></div>
    <div className="table-wrap"><table className="data-table"><thead><tr><th>Test case</th><th>Category</th><th>Page / Scope</th><th>Last result</th><th>Duration</th><th>Actions</th></tr></thead><tbody>{filtered.map((test) => <tr key={test.id}><td><div className="test-name"><span className="test-code-icon"><FileCheck2 size={16} /></span><span><strong>{test.name}</strong><small>{test.id}</small></span></div></td><td><span className="category-pill">{test.category}</span></td><td><code>{test.page}</code></td><td><span className={`status-pill ${statusClass(test.last)}`}><i />{test.last}</span></td><td className="found-cell">{test.duration}</td><td><div className="test-actions"><button className="row-action" title="Run demo test" aria-label={`Run ${test.name}`} onClick={() => onRun(test.id)}><PlayCircle size={15} /></button><button className="row-action" title="Edit test case" aria-label={`Edit ${test.name}`} onClick={() => onEdit(test)}><Pencil size={15} /></button><button className="row-action danger-action" title="Delete test case" aria-label={`Delete ${test.name}`} onClick={() => onDelete(test.id)}><Trash2 size={15} /></button></div></td></tr>)}</tbody></table>{filtered.length === 0 && <div className="empty-state"><ListChecks size={24} /><strong>No test cases found</strong><span>Add a test case or choose a different filter.</span></div>}</div>
    <div className="table-footer"><span>Showing <strong>{filtered.length}</strong> of {cases.length} test cases</span><span className="subtle-text">Changes are saved in this browser</span></div>
  </section>
}

function HistoryPage({ scans, onViewIssues, onExport }) {
  const [statusFilter, setStatusFilter] = useState('All')
  const [query, setQuery] = useState('')
  const filtered = scans.filter((scan) => (statusFilter === 'All' || scan.status === statusFilter) && `${scan.id} ${scan.url} ${scan.kind}`.toLowerCase().includes(query.toLowerCase()))
  const completed = scans.filter((scan) => scan.status === 'Completed').length
  const totalBugs = scans.reduce((total, scan) => total + Number(scan.bugs || 0), 0)
  return <section className="panel data-panel">
    <div className="history-summary"><div><span className="stat-icon orange"><Activity size={18} /></span><div><strong>{scans.length}</strong><small>Total scans run</small></div></div><div><span className="stat-icon green"><CheckCircle2 size={18} /></span><div><strong>{completed}</strong><small>Successful scans</small></div></div><div><span className="stat-icon red"><Bug size={18} /></span><div><strong>{totalBugs}</strong><small>Sample findings recorded</small></div></div></div>
    <div className="table-toolbar-title"><div><h3>All scan runs</h3><p>Search, filter, and export your saved scan history.</p></div><button className="button button-secondary button-compact" onClick={onExport}><Download size={14} /> Export report</button></div>
    <div className="history-toolbar"><div className="table-search"><Search size={15} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search website or scan ID..." /></div><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label="Filter scan status"><option>All</option><option>Completed</option><option>Failed</option></select><button className="button button-secondary button-compact" onClick={() => { setQuery(''); setStatusFilter('All') }}><X size={14} /> Reset</button></div>
    <div className="table-wrap"><table className="data-table"><thead><tr><th>Scan / Website</th><th>Scan date</th><th>Type</th><th>Pages</th><th>Issues</th><th>Quality</th><th>Status</th></tr></thead><tbody>{filtered.map((scan) => <tr key={scan.id}><td><div className="history-site"><span className="scan-mini-icon"><Globe2 size={16} /></span><span><strong>{scan.url.replace(/^https?:\/\//, '')}</strong><small>{scan.id}</small></span></div></td><td className="found-cell">{scan.date}</td><td><span className="type-label">{scan.kind}</span></td><td>{scan.pages}</td><td><strong className={scan.bugs ? 'text-orange' : ''}>{scan.bugs}</strong></td><td>{scan.score != null ? <span className="quality-score">{scan.score}<small>/100</small></span> : '—'}</td><td><span className={`status-pill ${statusClass(scan.status)}`}><i />{scan.status}</span></td></tr>)}</tbody></table>{filtered.length === 0 && <div className="empty-state"><Search size={24} /><strong>No scans match</strong><span>Try another search or status.</span></div>}</div>
    <div className="table-footer"><span>Showing <strong>{filtered.length}</strong> of {scans.length} saved scans</span><button className="text-link" onClick={onViewIssues}>View detected issues <ArrowRight size={14} /></button></div>
  </section>
}

function SettingsPage({ settings, setSettings, onToast }) {
  const groups = [
    { title: 'Notifications', description: 'Choose how BugHunter keeps you in the loop.', items: [{ id: 'emailAlerts', title: 'Email notifications', desc: 'Save your alert preference. Email delivery requires a connected backend.' }] },
    { title: 'Scan preferences', description: 'Set default behavior for your automated scans.', items: [{ id: 'autoRetry', title: 'Automatically retry failed scans', desc: 'Save this preference for the future browser-automation runner.' }, { id: 'screenshotEvidence', title: 'Capture screenshot evidence', desc: 'Save this preference for use when a browser-automation backend is connected.' }] },
    { title: 'Appearance', description: 'Personalize your BugHunter workspace.', items: [{ id: 'darkMode', title: 'Dark mode', desc: 'Use a darker interface for your workspace.' }] },
  ]
  return <div className="settings-layout"><div className="settings-main">{groups.map((group) => <section className="panel settings-panel" key={group.title}><div className="settings-heading"><h3>{group.title}</h3><p>{group.description}</p></div>{group.items.map((item) => <div className="setting-row" key={item.id}><div><strong>{item.title}</strong><span>{item.desc}</span></div><button className={`toggle ${settings[item.id] ? 'on' : ''}`} role="switch" aria-checked={settings[item.id]} onClick={() => { setSettings((prev) => ({ ...prev, [item.id]: !prev[item.id] })); onToast(`${item.title} ${settings[item.id] ? 'disabled' : 'enabled'}`) }}><i /></button></div>)}</section>)}</div><aside className="settings-aside"><div className="panel account-panel"><div className="account-avatar">PS</div><span className="eyebrow">WORKSPACE OWNER</span><h3>Prasang Singh</h3><p>prasangsingh0041@gmail.com</p><div className="account-plan"><span>Current plan</span><strong>Free <span>ACTIVE</span></strong></div><button className="button button-secondary button-full" onClick={() => onToast('Plan settings are a frontend preview and are not connected to billing.')}>Manage plan <ArrowRight size={14} /></button></div><div className="panel api-panel"><div className="api-panel-icon"><Code2 size={18} /></div><h3>Developer settings</h3><p>Connect BugHunter to your CI/CD pipeline with an API key.</p><button className="text-link" onClick={() => onToast('API keys and documentation become available after backend setup.')}>API documentation <ArrowRight size={14} /></button></div></aside></div>
}

function IssueModal({ issue, onClose, onUpdate, onToast }) {
  useEffect(() => { const handle = (event) => event.key === 'Escape' && onClose(); window.addEventListener('keydown', handle); return () => window.removeEventListener('keydown', handle) }, [onClose])
  return <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}><div className="issue-modal"><div className="modal-header"><div className="modal-id">{issue.id} <span className={`severity-pill ${severityClass(issue.severity)}`}>{issue.severity}</span></div><button className="icon-button" onClick={onClose} aria-label="Close dialog"><X size={19} /></button></div><div className="modal-title-row"><span className={`issue-symbol large ${severityClass(issue.severity)}`}><Bug size={20} /></span><div><h2>{issue.title}</h2><p>Detected {issue.found} · {issue.type} issue</p></div></div><div className="modal-detail-grid"><div><span>Page</span><strong>{issue.page}</strong></div><div><span>Browser</span><strong>{issue.browser}</strong></div><div><span>Status</span><strong><span className={`status-pill ${statusClass(issue.status)}`}><i />{issue.status}</span></strong></div></div><div className="issue-description"><h4>What we found</h4><p>{issue.description}</p></div><div className="selector-block"><div><span>Element selector</span><button onClick={async () => { try { await navigator.clipboard.writeText(issue.selector); onToast('Element selector copied') } catch { onToast('Clipboard permission was not available') } }}><Code2 size={13} /> Copy</button></div><code>{issue.selector}</code></div><div className="modal-footer"><label className="subtle-text issue-status-label">Issue status<select className="status-select" value={issue.status} onChange={(event) => onUpdate(issue.id, event.target.value)}><option>Open</option><option>In progress</option><option>Resolved</option></select></label><div><button className="button button-secondary" onClick={onClose}>Close</button></div></div></div></div>
}

export default App


function TestCaseEditor({ initial, onClose, onSave }) {
  useEffect(() => { const handle = (event) => event.key === 'Escape' && onClose(); window.addEventListener('keydown', handle); return () => window.removeEventListener('keydown', handle) }, [onClose])
  const [form, setForm] = useState({ name: initial.name || '', category: initial.category || 'Functional', page: initial.page || '/', description: initial.description || '', id: initial.id })
  const [error, setError] = useState('')
  const submit = (event) => {
    event.preventDefault()
    if (!form.name.trim() || !form.page.trim()) { setError('Test name and page/scope are required.'); return }
    onSave({ ...form, name: form.name.trim(), page: form.page.trim(), description: form.description.trim() })
  }
  return <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><form className="issue-modal editor-modal" onSubmit={submit}><div className="modal-header"><div className="modal-id">TEST LIBRARY</div><button type="button" className="icon-button" onClick={onClose} aria-label="Close editor"><X size={19} /></button></div><h2 className="editor-title">{form.id ? 'Edit test case' : 'Create test case'}</h2><p className="editor-copy">Define a reusable check for your local demo test library.</p><label className="editor-field">Test name<input autoFocus value={form.name} onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))} placeholder="e.g. Contact form submits successfully" /></label><div className="editor-two-col"><label className="editor-field">Category<select value={form.category} onChange={(event) => setForm((prev) => ({ ...prev, category: event.target.value }))}><option>Functional</option><option>Smoke</option><option>Navigation</option><option>Forms</option><option>Accessibility</option><option>Responsive</option><option>Visual</option><option>E-commerce</option></select></label><label className="editor-field">Page / scope<input value={form.page} onChange={(event) => setForm((prev) => ({ ...prev, page: event.target.value }))} placeholder="/contact or Global" /></label></div><label className="editor-field">Description<textarea rows="3" value={form.description} onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))} placeholder="What should this test verify?" /></label>{error && <p className="editor-error">{error}</p>}<div className="modal-footer"><span className="subtle-text">Saved to this browser</span><div><button type="button" className="button button-secondary" onClick={onClose}>Cancel</button><button type="submit" className="button button-primary"><Save size={14} /> Save test</button></div></div></form></div>
}

function CommandPalette({ query, setQuery, onClose, onNavigate }) {
  const pages = [
    { id: 'overview', label: 'Overview', description: 'Dashboard and website health', icon: LayoutDashboard },
    { id: 'new-scan', label: 'New scan', description: 'Start a website scan demo', icon: Target },
    { id: 'issues', label: 'Bug reports', description: 'Search and update detected issues', icon: Bug },
    { id: 'test-cases', label: 'Test cases', description: 'Create and run test cases', icon: ListChecks },
    { id: 'history', label: 'Scan history', description: 'Review previous scan runs', icon: FileClock },
    { id: 'settings', label: 'Settings', description: 'Preferences and appearance', icon: Settings },
  ]
  const matches = pages.filter((page) => `${page.label} ${page.description}`.toLowerCase().includes(query.toLowerCase()))
  return <div className="modal-backdrop command-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><div className="command-modal"><div className="command-input"><Search size={18} /><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search BugHunter pages and actions..." /><kbd>ESC</kbd></div><div className="command-results">{matches.map(({ id, label, description, icon: Icon }) => <button key={id} onClick={() => onNavigate(id)}><span><Icon size={17} /></span><span><strong>{label}</strong><small>{description}</small></span><ChevronRight size={15} /></button>)}{matches.length === 0 && <div className="command-empty">No matching pages. Try “scan”, “issues”, or “settings”.</div>}</div><div className="command-hint">Navigate with a click · Press <kbd>Ctrl</kbd> + <kbd>K</kbd> to open</div></div></div>
}
