import React, { useState } from 'react';

// --- MOCK DATA ---
const MOCK_RENEWALS = [
  { id: 1, address: "101 Main St, Apt 4B", tenant: "Alice Johnson", status: "Pricing", sla: "2 days left", progress: "4/20", urgent: false },
  { id: 2, address: "205 Oak Avenue", tenant: "Bob Smith", status: "Sent", sla: "Overdue", progress: "14/20", urgent: true },
  { id: 3, address: "502 Sunset Blvd, #10", tenant: "Charlie Davis", status: "Signed", sla: "Completed", progress: "20/20", urgent: false },
  { id: 4, address: "88 Pine Rd", tenant: "Diana Prince", status: "Negotiating", sla: "1 day left", progress: "16/20", urgent: true },
];

const MOCK_MESSAGES = [
  { id: 101, sender: "Alice Johnson", text: "I received the renewal offer. Can we discuss the 5% increase?", time: "2:30 PM", type: "email" },
  { id: 102, sender: "System", text: "Offer for 205 Oak Avenue sent to Bob Smith via SMS.", time: "11:15 AM", type: "event" },
  { id: 103, sender: "Samantha Blake", text: "Need to manually review the custom data fields for this one.", time: "Last Tuesday", type: "note" },
];

const App = () => {
  const [selectedId, setSelectedId] = useState(1);
  const selectedRenewal = MOCK_RENEWALS.find(r => r.id === selectedId);

  return (
    <div className="app-shell">
      {/* 1. SIDEBAR NAVIGATION */}
      <aside className="global-nav">
        <div className="logo-section">
          <div className="logo-bubble">RV</div>
        </div>
        <nav className="nav-items">
          <NavItem icon="🏠" active />
          <NavItem icon="📩" badge="3" />
          <NavItem icon="📝" />
          <NavItem icon="📊" />
        </nav>
        <div className="user-profile">
          <img src="https://ui-avatars.com/api/?name=Samantha+Blake&background=10B981&color=fff" alt="SB" />
        </div>
      </aside>

      {/* 2. RENEWALS WORKBENCH (THE "CHECKLIST") */}
      <main className="workbench">
        <header className="wb-header">
          <div className="header-top">
            <h1>Renewals Workbench</h1>
            <div className="filter-group">
              <span className="pill active">Active</span>
              <span className="pill">Completed</span>
              <span className="pill">Lapsed</span>
            </div>
          </div>
          <p className="subtitle">Managing {MOCK_RENEWALS.length} active renewals across your portfolio.</p>
        </header>

        <section className="renewal-list scrollable">
          {MOCK_RENEWALS.map(renewal => (
            <div
              key={renewal.id}
              className={`renewal-card glass animate-fade ${renewal.id === selectedId ? 'selected' : ''}`}
              onClick={() => setSelectedId(renewal.id)}
            >
              <div className="card-top">
                <span className={`status-badge status-${renewal.status.toLowerCase()}`}>{renewal.status}</span>
                {renewal.urgent && <span className="urgent-icon">⚠️</span>}
              </div>
              <h3>{renewal.address}</h3>
              <p className="tenant-name">{renewal.tenant}</p>
              <div className="progress-bar-container">
                <div className="progress-label">
                  <span>Step {renewal.progress}</span>
                  <span className={renewal.sla === 'Overdue' ? 'text-danger' : 'text-muted'}>{renewal.sla}</span>
                </div>
                <div className="bar-bg">
                  <div
                    className="bar-fill"
                    style={{ width: `${(parseInt(renewal.progress.split('/')[0]) / 20) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </section>
      </main>

      {/* 3. COMMUNICATION & CONTEXT PANEL */}
      <aside className="context-panel glass-no-blur">
        <header className="context-header">
          <div className="tabs">
            <span className="tab-item active">Communication</span>
            <span className="tab-item">Details</span>
          </div>
        </header>

        <section className="communication-timeline scrollable">
          <div className="timeline-header">
            <h3>Unified Timeline</h3>
            <button className="btn-sm">New Message</button>
          </div>

          {MOCK_MESSAGES.map(msg => (
            <div key={msg.id} className="timeline-item">
              <div className="msg-meta">
                <span className="msg-icon">{msg.type === 'email' ? '📨' : msg.type === 'sms' ? '📱' : '⚙️'}</span>
                <span className="msg-sender">{msg.sender}</span>
                <span className="msg-time">{msg.time}</span>
              </div>
              <p className="msg-text">{msg.text}</p>
              {msg.id === 101 && (
                <div className="quick-action-bar">
                  <button className="btn-ghost">Reply</button>
                  <button className="btn-ghost">Add Note</button>
                </div>
              )}
            </div>
          ))}

          {/* ETHAN'S PRODUCTIVITY LAYER: AI DRAFTING */}
          <div className="ai-draft-assistant animate-fade">
            <div className="ai-header">
              <span>✨ AI Smart Reply</span>
              <button className="btn-sm-ghost">Settings</button>
            </div>
            <p className="ai-summary">Proposed 5% increase matches market trends for Zip Code 77002. Total impact: +$1,200/yr.</p>
            <div className="ai-actions">
              <button className="btn-ai-pill">"Agree to 4% increase"</button>
              <button className="btn-ai-pill">"Request phone call"</button>
            </div>
          </div>

          {/* SAMANTHA'S SAFETY GATE */}
          <div className="safety-gate-card glass-no-blur">
            <div className="gate-header">
              <span className="gate-icon">🛡️</span>
              <h4>Samantha's Safety Gate</h4>
            </div>
            <p>Manual review of <strong>Custom Data Fields</strong> required before offer can be finalized.</p>
            <div className="gate-checklist">
              <label><input type="checkbox" /> % Increase Calculation</label>
              <label><input type="checkbox" /> Base Rent Consistency</label>
              <label><input type="checkbox" /> Lease End Dates</label>
            </div>
            <button className="btn-primary" style={{ width: '100%', marginTop: '12px' }}>Finalize & Send Offer</button>
          </div>
        </section>

        {/* INLINE REPLY AREA */}
        <footer className="comm-input">
          <input type="text" placeholder="Type a message or note..." />
          <button className="send-btn">🚀</button>
        </footer>
      </aside>

      <style>{`
        .app-shell {
          display: grid;
          grid-template-columns: 80px 1fr 400px;
          height: 100vh;
          width: 100vw;
          overflow: hidden;
        }

        /* Nav Style */
        .global-nav {
          background: var(--bg-sidebar);
          border-right: 1px solid var(--glass-border);
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 24px 0;
        }
        .logo-bubble {
          width: 44px;
          height: 44px;
          background: var(--primary);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 1.2rem;
          margin-bottom: 48px;
        }
        .nav-items {
          display: flex;
          flex-direction: column;
          gap: 32px;
          flex-grow: 1;
        }
        .nav-item {
          font-size: 1.5rem;
          opacity: 0.5;
          cursor: pointer;
          position: relative;
        }
        .nav-item.active { opacity: 1; }
        .nav-item.active::after {
          content: '';
          position: absolute;
          left: -20px;
          top: 0;
          height: 100%;
          width: 4px;
          background: var(--primary);
          border-radius: 0 4px 4px 0;
        }
        .user-profile img {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 2px solid var(--primary);
        }

        /* Workbench Style */
        .workbench {
          padding: 32px 48px;
          display: flex;
          flex-direction: column;
          gap: 32px;
        }
        .wb-header h1 { font-size: 2rem; margin-bottom: 8px; }
        .subtitle { color: var(--text-muted); }
        .header-top { display: flex; justify-content: space-between; align-items: center; }
        .filter-group { display: flex; gap: 8px; background: rgba(255,255,255,0.05); padding: 4px; border-radius: 10px; }
        .pill { padding: 6px 16px; border-radius: 8px; font-size: 0.85rem; cursor: pointer; }
        .pill.active { background: rgba(255,255,255,0.1); color: white; }

        .renewal-list {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 20px;
          overflow-y: auto;
          padding-bottom: 40px;
        }
        .renewal-card {
          padding: 24px;
          border-radius: 20px;
          transition: all 0.2s;
          cursor: pointer;
        }
        .renewal-card:hover { transform: translateY(-4px); background: rgba(255,255,255,0.05); }
        .renewal-card.selected { border: 1px solid var(--primary); background: rgba(16, 185, 129, 0.05); }
        .card-top { display: flex; justify-content: space-between; margin-bottom: 16px; }
        .tenant-name { color: var(--text-muted); margin-bottom: 20px; font-size: 0.9rem; }
        
        .progress-bar-container { display: flex; flex-direction: column; gap: 8px; }
        .progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; }
        .bar-bg { height: 6px; background: rgba(255,255,255,0.05); border-radius: 10px; overflow: hidden; }
        .bar-fill { height: 100%; background: var(--primary); border-radius: 10px; }

        /* Context Style */
        .context-panel {
          border-left: 1px solid var(--glass-border);
          display: flex;
          flex-direction: column;
          background: rgba(15, 23, 42, 0.4);
        }
        .ai-draft-assistant {
          margin-top: 24px;
          padding: 20px;
          border-radius: 16px;
          background: linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(59, 130, 246, 0.1));
          border: 1px solid rgba(139, 92, 246, 0.2);
        }
        .ai-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; color: var(--accent-purple); font-weight: 600; font-size: 0.8rem; }
        .ai-summary { font-size: 0.8rem; color: #CBD5E1; margin-bottom: 16px; line-height: 1.4; }
        .ai-actions { display: flex; flex-wrap: wrap; gap: 8px; }
        .btn-ai-pill { padding: 6px 12px; border-radius: 20px; font-size: 0.75rem; background: rgba(255,255,255,0.05); border: 1px solid rgba(139, 92, 246, 0.3); color: white; cursor: pointer; transition: 0.2s; }
        .btn-ai-pill:hover { background: rgba(139, 92, 246, 0.3); }
        .btn-sm-ghost { background: transparent; color: var(--text-muted); font-size: 0.65rem; border: none; }

        .context-header { padding: 24px; border-bottom: 1px solid var(--glass-border); }
        .tabs { display: flex; gap: 24px; font-size: 0.9rem; color: var(--text-muted); }
        .tab-item.active { color: white; border-bottom: 2px solid var(--primary); padding-bottom: 8px; }
        
        .communication-timeline { flex-grow: 1; padding: 24px; display: flex; flex-direction: column; gap: 24px; overflow-y: auto; }
        .timeline-header { display: flex; justify-content: space-between; align-items: center; }
        .btn-sm { font-size: 0.75rem; background: rgba(255,255,255,0.1); color: white; padding: 4px 12px; border-radius: 6px; }
        
        .timeline-item { padding: 16px; border-radius: 12px; background: rgba(255,255,255,0.02); border: 1px solid var(--glass-border); }
        .msg-meta { display: flex; gap: 10px; align-items: center; margin-bottom: 8px; font-size: 0.8rem; }
        .msg-sender { font-weight: 500; color: var(--primary); }
        .msg-time { color: var(--text-muted); margin-left: auto; }
        .msg-text { font-size: 0.9rem; line-height: 1.5; color: #E2E8F0; }
        
        .quick-action-bar { margin-top: 12px; display: flex; gap: 8px; }
        .btn-ghost { font-size: 0.7rem; color: var(--text-muted); background: transparent; border: 1px solid rgba(255,255,255,0.1); padding: 4px 8px; border-radius: 4px; }
        
        .safety-gate-card { padding: 20px; border-radius: 16px; border: 1px dashed var(--accent-gold); margin-top: 24px; background: rgba(245, 158, 11, 0.05); }
        .gate-header { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; color: var(--accent-gold); }
        .gate-checklist { display: flex; flex-direction: column; gap: 8px; font-size: 0.8rem; color: var(--text-muted); margin-top: 12px; }
        .gate-checklist label { display: flex; gap: 8px; align-items: center; }

        .comm-input { padding: 20px; border-top: 1px solid var(--glass-border); display: flex; gap: 12px; }
        .comm-input input { flex-grow: 1; background: rgba(255,255,255,0.05); border: 1px solid var(--glass-border); border-radius: 10px; padding: 12px; color: white; font-family: inherit; }
        .send-btn { background: var(--primary); border: none; padding: 10px 16px; border-radius: 10px; font-size: 1.2rem; }

        .text-danger { color: var(--danger); }
        .text-muted { color: var(--text-muted); }
        .scrollable { overflow-y: auto; }
      `}</style>
    </div>
  );
}

const NavItem = ({ icon, active, badge }) => (
  <div className={`nav-item ${active ? 'active' : ''}`}>
    <span>{icon}</span>
    {badge && <span className="nav-badge">{badge}</span>}
  </div>
);

export default App;
