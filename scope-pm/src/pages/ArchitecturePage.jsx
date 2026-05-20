export default function ArchitecturePage() {
  return (
    <>
      <div className="sec-head">
        <div>
          <div className="sec-title">🏗 System Architecture</div>
          <div className="sec-sub">Reference for the AI engineer — full stack, DB schema, API design &amp; real-time</div>
        </div>
      </div>

      {/* Stack Diagram */}
      <div className="panel mb-3">
        <div className="panel-title">Full Stack Overview</div>

        <div className="arch-layer" style={{ background: '#eff6ff', borderColor: '#bfdbfe' }}>
          <div className="arch-layer-title" style={{ color: '#1e40af' }}>🖥 Frontend — React + Vite (or Next.js App Router)</div>
          <div className="arch-boxes">
            {['KanbanBoard.jsx','GanttView.jsx','CalendarView.jsx','TeamPanel.jsx','TranscriptAgent.jsx','PersonPicker.jsx','ActivityFeed.jsx','NotificationBell.jsx'].map(b => (
              <div key={b} className="arch-box" style={{ border: '1px solid #bfdbfe', color: '#1e40af', fontSize: 10 }}>{b}</div>
            ))}
          </div>
          <div className="text-xs text-muted mt-2">State: Zustand (UI state) · Styling: Custom CSS · Real-time: Socket.io-client</div>
        </div>

        <div className="arch-arrow">↕ HTTPS REST + WebSocket (Socket.io)</div>

        <div className="arch-layer" style={{ background: '#f0fdf4', borderColor: '#bbf7d0' }}>
          <div className="arch-layer-title" style={{ color: '#065f46' }}>⚙ API Layer — Node.js + Express (or Hono)</div>
          <div className="arch-boxes">
            {['/api/auth','/api/users','/api/goals','/api/projects','/api/tasks','/api/transcripts','/api/activity','/api/slack','/api/calendar','/api/voice'].map(b => (
              <div key={b} className="arch-box" style={{ border: '1px solid #bbf7d0', color: '#065f46', fontSize: 10 }}>{b}</div>
            ))}
          </div>
          <div className="text-xs text-muted mt-2">Auth middleware: JWT (access token 15min) + Redis refresh tokens · Rate limiting: express-rate-limit · Validation: Zod</div>
        </div>

        <div className="arch-arrow">↕</div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
          {[
            { title: '🗄 PostgreSQL', bg: '#fef3c7', bc: '#fcd34d', tc: '#92400e', body: 'Primary data store · Prisma ORM · Row-level security · Migrations via Flyway' },
            { title: '⚡ Redis', bg: '#fdf4ff', bc: '#e9d5ff', tc: '#7e22ce', body: 'Session store · Pub/Sub for real-time events · Rate limit counters · Job queue' },
            { title: '⚙ Workers (Bull)', bg: '#f9fafb', bc: '#e5e7eb', tc: '#374151', body: 'Transcript processing · Whisper API calls · Email/Slack notifications · AI priority scoring' },
          ].map(({ title, bg, bc, tc, body }) => (
            <div key={title} className="arch-layer" style={{ background: bg, borderColor: bc, margin: 0 }}>
              <div className="arch-layer-title" style={{ color: tc, fontSize: 11 }}>{title}</div>
              <div className="text-xs text-muted">{body}</div>
            </div>
          ))}
        </div>

        <div className="arch-arrow">↕ External APIs</div>

        <div className="arch-layer" style={{ background: '#f3f4f6', borderColor: '#e5e7eb' }}>
          <div className="arch-layer-title" style={{ color: '#374151' }}>🔌 Integrations</div>
          <div className="arch-boxes">
            {[
              ['Slack Bolt', 'Bolt for JS · Message actions · OAuth'],
              ['Google Calendar API v3', 'events.watch · OAuth2 · Push webhooks'],
              ['Whisper API', 'openai/v1/audio/transcriptions'],
              ['Anthropic API', 'claude-sonnet-4-6 · Transcript agent · Priority agent'],
              ['Google Drive API', 'files.list · file picker'],
            ].map(([name, desc]) => (
              <div key={name} className="arch-box" style={{ border: '1px solid #e5e7eb' }}>
                <div style={{ fontSize: 11, fontWeight: 700 }}>{name}</div>
                <div style={{ fontSize: 9, color: 'var(--muted)', marginTop: 2 }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* DB Schema */}
      <div className="panel mb-3">
        <div className="panel-title">Database Schema — PostgreSQL (key tables)</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: 10 }}>
          {[
            { name: 'users',          color: '#fef3c7', tc: '#92400e', fields: [['id','UUID · PK'],['name','TEXT'],['email','TEXT · UNIQUE'],['role','ENUM admin|member|viewer'],['avatar_url','TEXT'],['presence','ENUM online|away|offline'],['created_at','TIMESTAMPTZ']] },
            { name: 'goals',          color: '#dbeafe', tc: '#1e40af', fields: [['id','UUID · PK'],['title','TEXT'],['owner_id','UUID → users'],['target_date','DATE'],['status','ENUM'],['description','TEXT'],['created_at','TIMESTAMPTZ']] },
            { name: 'projects',       color: '#d1fae5', tc: '#065f46', fields: [['id','UUID · PK'],['goal_id','UUID → goals'],['title','TEXT'],['priority','ENUM High|Med|Low'],['status','ENUM'],['start_date','DATE'],['end_date','DATE'],['view_config','JSONB']] },
            { name: 'project_members',color: '#ede9fe', tc: '#4c1d95', fields: [['project_id','UUID → projects · PK'],['user_id','UUID → users · PK'],['role','ENUM owner|member|viewer'],['added_at','TIMESTAMPTZ']] },
            { name: 'tasks',          color: '#f0fdf4', tc: '#15803d', fields: [['id','UUID · PK'],['project_id','UUID → projects'],['title','TEXT'],['assignee_id','UUID → users'],['due_date','DATE'],['priority','ENUM'],['effort','ENUM'],['status','ENUM'],['source','ENUM manual|slack|transcript|agent'],['created_by','UUID → users']] },
            { name: 'transcripts',    color: '#fef9c3', tc: '#854d0e', fields: [['id','UUID · PK'],['project_id','UUID → projects'],['title','TEXT'],['raw_text','TEXT'],['summary','TEXT'],['decisions','JSONB'],['action_items','JSONB'],['calendar_event_id','TEXT'],['processed_at','TIMESTAMPTZ']] },
            { name: 'activity_log',   color: '#f3f4f6', tc: '#374151', fields: [['id','UUID · PK'],['user_id','UUID → users'],['action','TEXT'],['target_type','TEXT'],['target_id','UUID'],['project_id','UUID'],['metadata','JSONB'],['created_at','TIMESTAMPTZ']] },
            { name: 'notifications',  color: '#fee2e2', tc: '#991b1b', fields: [['id','UUID · PK'],['user_id','UUID → users'],['message','TEXT'],['type','TEXT'],['read','BOOLEAN'],['action_url','TEXT'],['created_at','TIMESTAMPTZ']] },
          ].map(t => (
            <div key={t.name} className="schema-table">
              <div className="schema-table-head" style={{ background: t.color, color: t.tc }}>{t.name}</div>
              {t.fields.map(([f, type]) => (
                <div key={f} className="schema-field">
                  <span style={{ color: type.includes('PK') ? '#f59e0b' : type.includes('→') ? '#2563eb' : 'var(--text)' }}>{f}</span>
                  <span className="schema-type">{type}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* API Reference */}
      <div className="panel mb-3">
        <div className="panel-title">REST API Reference</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 20px' }}>
          {[
            ['GET',    '/api/users',                        'List all workspace members'],
            ['POST',   '/api/users/invite',                 'Invite a new member (sends email)'],
            ['PUT',    '/api/users/:id/role',               'Change member role'],
            ['GET',    '/api/goals',                        'List goals for workspace'],
            ['POST',   '/api/goals',                        'Create goal'],
            ['GET',    '/api/projects',                     'List projects (filter by goal)'],
            ['POST',   '/api/projects',                     'Create project'],
            ['GET',    '/api/projects/:id/members',         'List project stakeholders'],
            ['POST',   '/api/projects/:id/members',         'Add stakeholder to project'],
            ['DELETE', '/api/projects/:id/members/:uid',    'Remove stakeholder'],
            ['GET',    '/api/tasks',                        'List tasks (filter by project/assignee)'],
            ['POST',   '/api/tasks',                        'Create task'],
            ['PUT',    '/api/tasks/:id',                    'Update task (status, assignee, priority)'],
            ['PUT',    '/api/tasks/:id/assignee',           'Reassign task → triggers notification'],
            ['POST',   '/api/transcripts',                  'Upload & process transcript'],
            ['GET',    '/api/transcripts/:id/tasks',        'Tasks extracted from transcript'],
            ['GET',    '/api/activity',                     'Paginated activity log'],
            ['GET',    '/api/notifications',                'Unread notifications for current user'],
            ['POST',   '/api/slack/actions',                'Slack shortcut webhook receiver'],
            ['POST',   '/api/calendar/webhook',             'Google Calendar push notification receiver'],
            ['POST',   '/api/voice/transcribe',             'Accepts .m4a → Whisper → returns text'],
          ].map(([method, path, desc]) => (
            <div key={path} className="api-row">
              <span className={`api-method api-${method.toLowerCase()}`}>{method}</span>
              <span className="api-path">{path}</span>
              <span className="api-desc text-xs text-muted">{desc}</span>
            </div>
          ))}
        </div>
      </div>

      {/* WebSocket Events */}
      <div className="panel mb-3">
        <div className="panel-title">WebSocket Events (Socket.io)</div>
        <div className="text-xs text-muted mb-2">Client subscribes to workspace:{'{id}'} and project:{'{id}'} rooms on connect.</div>
        <div style={{ marginBottom: 10 }}>
          <div className="text-xs font-bold text-muted mb-1" style={{ textTransform: 'uppercase', letterSpacing: '.05em' }}>Server → Client (broadcasts)</div>
          {['task:created','task:updated','task:assigned','task:status_changed','project:member_added','transcript:processed','notification:new','member:presence_changed','activity:new'].map(e => (
            <span key={e} className="event-chip">📡 {e}</span>
          ))}
        </div>
        <div>
          <div className="text-xs font-bold text-muted mb-1" style={{ textTransform: 'uppercase', letterSpacing: '.05em' }}>Client → Server</div>
          {['presence:update','task:lock (editing indicator)','task:unlock','typing:start','typing:stop'].map(e => (
            <span key={e} className="event-chip">↑ {e}</span>
          ))}
        </div>
      </div>

      {/* Auth Flow */}
      <div className="panel mb-3">
        <div className="panel-title">Auth Flow</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', fontSize: 12 }}>
          {[
            ['User signs in', 'var(--primary-l)', '#1e40af'],
            ['Google OAuth2 or email/password', '#f3f4f6', '#374151'],
            ['Server issues JWT (15min) + refresh token (7d in Redis)', 'var(--amber-l)', '#92400e'],
            ['Access token stored in memory (not localStorage)', 'var(--purple-l)', '#4c1d95'],
            ['Refresh token in HttpOnly cookie', 'var(--green-l)', '#065f46'],
            ['Silent refresh 1min before expiry', '#f3f4f6', '#374151'],
            ['Workspace membership checked on every request', 'var(--primary-l)', '#1e40af'],
          ].map(([label, bg, col], i) => (
            <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              {i > 0 && <span style={{ color: '#d1d5db' }}>→</span>}
              <span style={{ padding: '5px 10px', background: bg, color: col, borderRadius: 6, fontWeight: 500 }}>{label}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Deployment */}
      <div className="panel" style={{ background: 'var(--bg)' }}>
        <div className="panel-title">Deployment Guide</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))', gap: 10 }}>
          {[
            ['Frontend',    'Vercel · Vite/Next.js · Edge network CDN · Preview deploys per PR'],
            ['API Server',  'Railway or Render · Node.js container · Auto-deploy from main · Health checks'],
            ['Database',    'Supabase (Postgres + Auth) or Railway Postgres · Automated backups · Connection pooling via PgBouncer'],
            ['Redis',       'Upstash (serverless Redis) · Free tier covers dev · Scales with usage'],
            ['Workers',     'Railway background worker dyno · Bull queue · Retry logic for Whisper/AI calls'],
            ['File Storage','Supabase Storage or AWS S3 · Voice memo uploads · Signed URLs for access'],
            ['Monitoring',  'Sentry (errors) · Posthog (product analytics) · Uptime Robot · Logtail for logs'],
            ['CI/CD',       'GitHub Actions · Lint + typecheck + test on PR · Auto-deploy on merge to main'],
          ].map(([title, desc]) => (
            <div key={title} style={{ padding: 12, background: '#fff', borderRadius: 8, border: '1.5px solid var(--border)' }}>
              <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 4 }}>{title}</div>
              <div className="text-xs text-muted">{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
