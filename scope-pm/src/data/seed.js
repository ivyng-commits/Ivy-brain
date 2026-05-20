export const goals = [
  { id: 'g1', title: 'Onboarding, Expansion & Retention', owner: 'Ivy Ng', targetDate: '2026-06-30', description: '' },
  { id: 'g2', title: 'Process Optimisation', owner: 'Ivy Ng', targetDate: '2026-06-30', description: '' },
  { id: 'g3', title: 'Support Product Comms', owner: 'Ivy Ng', targetDate: '2026-06-30', description: '' },
];

export const projects = [
  { id: 'p1',  goalId: 'g1', title: 'Customer.io Migration',                   priority: 'High',   status: 'Not started', stakeholders: ['Ray Tran','Jonathan Teo','Joshua','Jimmy Nguyen','Eudoria Sin','Sally Yang'], start: '2026-03-01', end: '2026-04-30' },
  { id: 'p2',  goalId: 'g1', title: 'Refresh Paid Onboarding',                  priority: 'High',   status: 'Not started', stakeholders: ['Jonathan Teo'],                                                                start: '2026-03-04', end: '2026-04-20' },
  { id: 'p3',  goalId: 'g1', title: 'SS Lifecycle Roadshow Slides',             priority: 'Medium', status: 'In progress', stakeholders: ['Ivy Ng'],                                                                       start: '2026-03-01', end: '2026-04-05' },
  { id: 'p4',  goalId: 'g1', title: 'Construction-focused campaign',            priority: 'Medium', status: 'Not started', stakeholders: ['Ivy Ng'],                                                                       start: '2026-03-05', end: '2026-05-15' },
  { id: 'p5',  goalId: 'g2', title: 'Build Claude Cowork Workflows',            priority: 'High',   status: 'In progress', stakeholders: ['Jonathan Teo','Joshua','Ray Tran','Jimmy Nguyen','Sally Yang','Eudoria Sin'],   start: '2026-03-01', end: '2026-05-30' },
  { id: 'p6',  goalId: 'g2', title: 'Build Content Repository',                 priority: 'Medium', status: 'Not started', stakeholders: ['Jonathan Teo','Joshua','Ray Tran','Jimmy Nguyen','Sally Yang','Eudoria Sin'],   start: '2026-03-08', end: '2026-05-10' },
  { id: 'p7',  goalId: 'g2', title: 'Study Claude',                             priority: 'Medium', status: 'Not started', stakeholders: ['Ivy Ng'],                                                                       start: '2026-03-10', end: '2026-04-30' },
  { id: 'p8',  goalId: 'g2', title: 'Google Cloud Repo/App Builds',             priority: 'Medium', status: 'Not started', stakeholders: [],                                                                               start: '2026-03-08', end: '2026-04-15' },
  { id: 'p9',  goalId: 'g3', title: 'AI-Assistant OEA',                         priority: 'High',   status: 'In progress', stakeholders: ['Ally Lasley'],                                                                  start: '2026-03-01', end: '2026-04-30' },
  { id: 'p10', goalId: 'g3', title: 'EdApp Deprecation',                        priority: 'High',   status: 'In progress', stakeholders: ['Phoebe Carter','Ray Tran'],                                                     start: '2026-03-01', end: '2026-04-15' },
  { id: 'p11', goalId: 'g3', title: 'PC-Issues New Profile',                    priority: 'Medium', status: 'In progress', stakeholders: ['Ivy Ng'],                                                                       start: '2026-03-05', end: '2026-04-20' },
  { id: 'p12', goalId: 'g3', title: 'Template ID Migration',                    priority: 'Medium', status: 'In progress', stakeholders: ['Ivy Ng'],                                                                       start: '2026-03-01', end: '2026-04-10' },
  { id: 'p13', goalId: 'g3', title: 'Incident - Malformed template IDs',        priority: 'Medium', status: 'Not started', stakeholders: ['Katy Jenkins'],                                                                 start: '2026-03-10', end: '2026-04-01' },
  { id: 'p14', goalId: 'g3', title: 'CL Ratings CSAT',                          priority: 'Medium', status: 'In progress', stakeholders: ['Sare Baker'],                                                                   start: '2026-03-01', end: '2026-03-30' },
  { id: 'p15', goalId: 'g3', title: 'CL UX Survey',                             priority: 'Medium', status: 'Done',        stakeholders: ['Sare Baker'],                                                                   start: '2026-02-15', end: '2026-03-15' },
  { id: 'p16', goalId: 'g3', title: 'Global Nav',                               priority: 'Medium', status: 'In progress', stakeholders: ['Jacqui Olver'],                                                                 start: '2026-03-05', end: '2026-04-20' },
  { id: 'p17', goalId: 'g3', title: 'SC Care Program',                          priority: 'Medium', status: 'In progress', stakeholders: ['Kristina Krause'],                                                              start: '2026-03-01', end: '2026-05-01' },
  { id: 'p18', goalId: 'g3', title: 'Incorporate community to comms',           priority: 'Low',    status: 'Not started', stakeholders: ['Jacob Leung'],                                                                   start: '2026-04-01', end: '2026-05-30' },
  { id: 'p19', goalId: 'g3', title: 'Empty State Banners',                      priority: 'Low',    status: 'In progress', stakeholders: ['Jonathan Teo'],                                                                  start: '2026-03-05', end: '2026-04-30' },
];

export const tasks = [
  { id: 't1',  projectId: 'p18', title: 'Check what comms would work best',           assignee: 'Ivy Ng', due: '2026-03-19', status: 'Not started', priority: 'Low',    effort: 'Average' },
  { id: 't2',  projectId: 'p12', title: 'Receive list from Maria',                    assignee: 'Ivy Ng', due: '2026-03-20', status: 'In progress', priority: 'High',   effort: 'Easy' },
  { id: 't3',  projectId: 'p3',  title: 'Create slidedeck of updates',                assignee: 'Ivy Ng', due: '2026-03-20', status: 'Not started', priority: 'Medium', effort: 'Hard' },
  { id: 't4',  projectId: 'p2',  title: 'Read through the onboarding',                assignee: 'Ivy Ng', due: '2026-03-20', status: 'Not started', priority: 'Medium', effort: 'Average' },
  { id: 't5',  projectId: 'p17', title: 'Draft emails',                               assignee: 'Ivy Ng', due: '2026-03-20', status: 'Not started', priority: 'Medium', effort: 'Hard' },
  { id: 't6',  projectId: 'p17', title: 'Review docs and slides',                     assignee: 'Ivy Ng', due: '2026-03-20', status: 'Not started', priority: 'Medium', effort: 'Average' },
  { id: 't7',  projectId: 'p14', title: 'Launch CSAT',                                assignee: 'Ivy Ng', due: '2026-03-25', status: 'Not started', priority: 'Medium', effort: 'Easy' },
  { id: 't8',  projectId: 'p9',  title: 'Draft admin-only email with A/B testing',    assignee: 'Ivy Ng', due: '2026-03-25', status: 'Not started', priority: 'High',   effort: 'Hard' },
  { id: 't9',  projectId: 'p12', title: 'Launch email',                               assignee: 'Ivy Ng', due: '2026-03-26', status: 'Not started', priority: 'High',   effort: 'Easy' },
  { id: 't10', projectId: 'p1',  title: 'Create Braze delivered ID and track it',     assignee: 'Ivy Ng', due: '2026-03-26', status: 'Not started', priority: 'High',   effort: 'Hard' },
  { id: 't11', projectId: 'p5',  title: 'Build Skills with PMK',                      assignee: 'Ivy Ng', due: '2026-03-27', status: 'Not started', priority: 'High',   effort: 'Hard' },
  { id: 't12', projectId: 'p10', title: 'Check activation of migrated orgs',          assignee: 'Ivy Ng', due: '2026-03-27', status: 'Not started', priority: 'High',   effort: 'Average' },
  { id: 't13', projectId: 'p9',  title: 'Share the comms to Ally',                    assignee: 'Ivy Ng', due: '2026-03-27', status: 'Not started', priority: 'High',   effort: 'Easy' },
  { id: 't14', projectId: 'p16', title: 'Create write-up documentation',              assignee: 'Ivy Ng', due: '2026-03-30', status: 'Not started', priority: 'Medium', effort: 'Easy' },
  { id: 't15', projectId: 'p16', title: 'Turn off in-app',                            assignee: 'Ivy Ng', due: '2026-03-30', status: 'Not started', priority: 'Low',    effort: 'Easy' },
  { id: 't16', projectId: 'p1',  title: 'Create transactional Renewals on CIO',       assignee: 'Ivy Ng', due: '2026-03-31', status: 'Not started', priority: 'High',   effort: 'Hard' },
];

export const transcripts = [
  {
    id: 'tr1', projectId: 'p1', title: 'Customer.io Migration Planning',
    date: '2026-03-18', duration: '45 min', participants: ['Ivy Ng', 'Ray Tran', 'Jonathan Teo'],
    processed: true,
    decisions: ['Braze ID tracking to be owned by Ray Tran', 'Migration deadline set for end of April'],
    actionItems: ['Create Braze delivered ID and track it — Ray Tran', 'Create transactional Renewals on CIO — Ivy Ng'],
  },
  {
    id: 'tr2', projectId: 'p9', title: 'AI-Assistant OEA Review',
    date: '2026-03-20', duration: '30 min', participants: ['Ivy Ng', 'Ally Lasley'],
    processed: true,
    decisions: ['Admin-only email confirmed with A/B test', 'Share comms draft with Ally by 27 March'],
    actionItems: ['Draft admin-only email with A/B testing — Ivy Ng', 'Share the comms to Ally — Ivy Ng'],
  },
  {
    id: 'tr3', projectId: 'p16', title: 'Global Nav Handover',
    date: '2026-03-22', duration: '20 min', participants: ['Ivy Ng', 'Jacqui Olver'],
    processed: true,
    decisions: ['In-app messaging to be turned off by end of March', 'Write-up doc needed for Jacqui'],
    actionItems: ['Create write-up documentation — Ivy Ng', 'Turn off in-app — Ivy Ng'],
  },
];

export const docs = [
  { id: 'd1', projectId: 'p1',  title: 'Customer.io Migration Runbook',          type: 'google-doc',   source: 'Google Drive', icon: '📄', meta: 'Updated 3 days ago · Drive' },
  { id: 'd2', projectId: 'p1',  title: 'CIO-234: Migration epic',                type: 'jira',         source: 'Jira',         icon: '🐛', meta: 'In progress · Jira' },
  { id: 'd3', projectId: 'p5',  title: 'Claude Cowork Workflows — Confluence',   type: 'confluence',   source: 'Confluence',   icon: '📝', meta: 'Updated today · Confluence' },
  { id: 'd4', projectId: 'p9',  title: '#lc-ai-assistant Slack channel',         type: 'slack',        source: 'Slack',        icon: '💬', meta: '12 unread · Slack' },
  { id: 'd5', projectId: 'p10', title: 'EdApp Deprecation comms plan',           type: 'google-doc',   source: 'Google Drive', icon: '📄', meta: 'Updated 1 week ago · Drive' },
  { id: 'd6', projectId: 'p12', title: 'Template ID Migration tracking sheet',   type: 'google-sheet', source: 'Google Drive', icon: '📊', meta: 'Updated 2 days ago · Drive' },
  { id: 'd7', projectId: 'p14', title: 'CL Ratings CSAT design',                 type: 'google-slide', source: 'Google Drive', icon: '🖼',  meta: 'Updated 5 days ago · Drive' },
  { id: 'd8', projectId: 'p16', title: 'Global Nav Jira epic',                   type: 'jira',         source: 'Jira',         icon: '🐛', meta: 'In progress · Jira' },
];

export const teamMembers = [
  { id: 'u1',  name: 'Ivy Ng',        email: 'ivy.ng@safetyculture.io',        role: 'admin',  title: 'Lifecycle Marketing Manager', dept: 'Marketing',        presence: 'online' },
  { id: 'u2',  name: 'Ray Tran',      email: 'ray.tran@safetyculture.io',      role: 'member', title: 'Marketing Ops',               dept: 'Marketing',        presence: 'online' },
  { id: 'u3',  name: 'Jonathan Teo',  email: 'jonathan.teo@safetyculture.io',  role: 'member', title: 'Senior Marketing Manager',    dept: 'Marketing',        presence: 'away' },
  { id: 'u4',  name: 'Ally Lasley',   email: 'ally.lasley@safetyculture.io',   role: 'member', title: 'Product Marketing',           dept: 'Marketing',        presence: 'online' },
  { id: 'u5',  name: 'Sare Baker',    email: 'sare.baker@safetyculture.io',    role: 'member', title: 'Customer Success Manager',    dept: 'Customer Success', presence: 'offline' },
  { id: 'u6',  name: 'Jacqui Olver',  email: 'jacqui.olver@safetyculture.io',  role: 'viewer', title: 'Design Lead',                 dept: 'Design',           presence: 'online' },
  { id: 'u7',  name: 'Phoebe Carter', email: 'phoebe.carter@safetyculture.io', role: 'member', title: 'Content Marketing',           dept: 'Marketing',        presence: 'away' },
  { id: 'u8',  name: 'Kristina Krause', email: 'kristina.krause@safetyculture.io', role: 'viewer', title: 'Customer Marketing Manager', dept: 'Marketing',   presence: 'offline' },
  { id: 'u9',  name: 'Joshua',        email: 'joshua@safetyculture.io',        role: 'member', title: 'Software Engineer',           dept: 'Engineering',      presence: 'online' },
  { id: 'u10', name: 'Jimmy Nguyen',  email: 'jimmy.nguyen@safetyculture.io',  role: 'member', title: 'Software Engineer',           dept: 'Engineering',      presence: 'online' },
  { id: 'u11', name: 'Sally Yang',    email: 'sally.yang@safetyculture.io',    role: 'member', title: 'Software Engineer',           dept: 'Engineering',      presence: 'away' },
  { id: 'u12', name: 'Eudoria Sin',   email: 'eudoria.sin@safetyculture.io',   role: 'member', title: 'Software Engineer',           dept: 'Engineering',      presence: 'offline' },
];

export const activityFeed = [
  { id: 'a1',  userId: 'u2', action: 'created task',                   target: 'Set up Braze delivered ID tracking',     targetType: 'task',       projectId: 'p1',   time: '2 min ago' },
  { id: 'a2',  userId: 'u4', action: 'was assigned to project',        target: 'AI-Assistant OEA',                       targetType: 'project',    projectId: 'p9',   time: '18 min ago' },
  { id: 'a3',  userId: 'u1', action: 'updated status → In Progress',   target: 'Receive list from Maria',                targetType: 'task',       projectId: 'p12',  time: '1h ago' },
  { id: 'a4',  userId: 'u3', action: 'added Eudoria Sin as stakeholder', target: 'Build Claude Cowork Workflows',         targetType: 'project',    projectId: 'p5',   time: '2h ago' },
  { id: 'a5',  userId: 'u1', action: 'processed transcript',            target: 'Customer.io Migration Planning',         targetType: 'transcript', projectId: 'p1',   time: '3h ago' },
  { id: 'a6',  userId: 'u7', action: 'created task',                   target: 'Review SC Care Program slides',          targetType: 'task',       projectId: 'p17',  time: 'Yesterday' },
  { id: 'a7',  userId: 'u5', action: 'completed task',                 target: 'CL UX Survey analysis',                  targetType: 'task',       projectId: 'p15',  time: 'Yesterday' },
  { id: 'a8',  userId: 'u6', action: 'was added as viewer',            target: 'Global Nav',                             targetType: 'project',    projectId: 'p16',  time: '2 days ago' },
  { id: 'a9',  userId: 'u1', action: 'created goal',                   target: 'Process Optimisation',                   targetType: 'goal',       projectId: null,   time: '3 days ago' },
  { id: 'a10', userId: 'u2', action: 'assigned self to task',          target: 'Create Braze delivered ID and track it', targetType: 'task',       projectId: 'p1',   time: '3 days ago' },
  { id: 'a11', userId: 'u9', action: 'joined the workspace',           target: 'Scope',                                  targetType: 'system',     projectId: null,   time: '4 days ago' },
  { id: 'a12', userId: 'u3', action: 'set goal target date',           target: 'Support Product Comms — Jun 30',         targetType: 'goal',       projectId: null,   time: '5 days ago' },
];

export const slackMessages = [
  { id: 'sm1', from: 'Ray Tran',       avatar: 'RT', channel: '#lc-migration',   time: 'Today 9:14am',      text: "Can someone make sure we set up the Braze delivered ID tracking before end of month? Feels like it keeps slipping.", suggestedTask: 'Set up Braze delivered ID tracking',         suggestedProject: 'p1',  converted: false },
  { id: 'sm2', from: 'Ally Lasley',    avatar: 'AL', channel: '#product-comms',  time: 'Today 10:02am',     text: 'Reminder that the AI-Assistant admin email still needs to go out with A/B test variant — Ivy can you confirm the copy is locked?', suggestedTask: 'Confirm and lock admin email copy (A/B)', suggestedProject: 'p9',  converted: false },
  { id: 'sm3', from: 'Jonathan Teo',   avatar: 'JT', channel: '#lc-cowork',      time: 'Yesterday 4:55pm',  text: 'We need to document the Claude Cowork workflow steps before the next sprint — who can own the write-up?',                 suggestedTask: 'Document Claude Cowork workflow steps',      suggestedProject: 'p5',  converted: false },
  { id: 'sm4', from: 'Kristina Krause', avatar: 'KK', channel: '#sc-care-program', time: 'Yesterday 2:30pm', text: 'Slides for the SC Care Program need reviewing before we send to stakeholders. Can Ivy take a look by Thursday?',           suggestedTask: 'Review SC Care Program slides',              suggestedProject: 'p17', converted: false },
];

export const calEvents = [
  { id: 'ce1', title: 'LC Team Standup',                    date: '2026-05-15', time: '9:00–9:30am',    attendees: ['Ivy Ng','Ray Tran','Jonathan Teo','Sally Yang'], suggestedProject: 'p5',  matchScore: 92, assignedProject: null, gcalId: 'abc123' },
  { id: 'ce2', title: 'Customer.io Migration Review',        date: '2026-05-15', time: '11:00–11:45am',  attendees: ['Ivy Ng','Ray Tran','Eudoria Sin'],               suggestedProject: 'p1',  matchScore: 98, assignedProject: null, gcalId: 'abc124' },
  { id: 'ce3', title: 'AI-Assistant OEA Sync — Ally',        date: '2026-05-16', time: '2:00–2:30pm',    attendees: ['Ivy Ng','Ally Lasley'],                         suggestedProject: 'p9',  matchScore: 95, assignedProject: 'p9', gcalId: 'abc125' },
  { id: 'ce4', title: 'SC Care Program — Stakeholder Review', date: '2026-05-19', time: '10:00–11:00am', attendees: ['Ivy Ng','Kristina Krause'],                      suggestedProject: 'p17', matchScore: 91, assignedProject: null, gcalId: 'abc126' },
  { id: 'ce5', title: '1:1 with Jonathan',                   date: '2026-05-20', time: '3:00–3:30pm',    attendees: ['Ivy Ng','Jonathan Teo'],                        suggestedProject: null,  matchScore: 0,  assignedProject: null, gcalId: 'abc127' },
];

export const voiceMemos = [
  {
    id: 'vm1', title: 'Quick update — Global Nav handover notes',
    date: '2026-05-14', duration: '3:42', size: '4.1 MB',
    status: 'done', projectId: 'p16',
    transcript: 'Spoke with Jacqui today. Key points: the in-app needs to be turned off by end of month, and she needs a write-up doc from me outlining the nav changes. Also flagged that the Global Nav comms should go out before the UI ships.',
    decisions: ['Turn off in-app by 31 March', 'Write-up doc needed before release'],
    actionItems: ['Create write-up documentation — Ivy', 'Turn off in-app — Ivy'],
  },
  {
    id: 'vm2', title: 'EdApp migration checklist run-through',
    date: '2026-05-15', duration: '5:15', size: '5.8 MB',
    status: 'processing', projectId: 'p10',
    transcript: null, decisions: null, actionItems: null,
  },
];
