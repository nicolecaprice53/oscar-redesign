import { Icon } from './Icon'

export type AppTab = 'register' | 'information'

export function AppHeader({ activeTab, onTabChange }: { activeTab: AppTab; onTabChange: (tab: AppTab) => void }) {
  return (
  <header>
    <div className="topbar">
      <div className="brand-group">
        <Icon className="apps-icon" name="grid" size={18} />
        <svg
          aria-label="Georgia Tech GT logo"
          className="gt-logo"
          data-name="GT Logo"
          role="img"
          viewBox="0 0 250 158"
        >
          <g data-name="Interlocking GT" transform="matrix(.81578 0 0 .81578 1.1766 1.1197)">
            <path
              data-name="GT outline"
              d="m120 60.7v49.5h27.6l2.7-14.1h8.6c-5.1 21.4-28.7 35.6-56.4 33.4-26.3-2-54.5-16.9-54.4-44.7.1-30.7 27.6-48.4 53.3-49.5 17.2-.7 36.5 5.9 50.4 17.4.8.7 1 .8 1.1.9s.2.1.9.7l.8.6h30.7V0h-31.9v15.3C140.4 7.7 119.8.4 96.1.5 69 .6 42.6 11.7 23.6 30.9 8.1 46.7-.2 65.9 0 85.2c.2 18.9 8.8 37 24 50.9 19.4 17.7 47.8 26.9 75.8 24.6 21.8-1.8 41.2-6.6 55.4-13.7v5.4H189V96.2h8.1v62.5h-16.2v31.9h74.9v-31.9h-16.2V96.1h34.2l2.5 14.1H304v-49.5H120Z"
            />
            <path
              data-name="GT inset"
              d="M125.4 104.8H143l2.7-14.1h19.6l-.5 3.1c-3.9 25.9-30.9 43.6-62.8 41.2-28.7-2.2-59.5-18.9-59.4-50.1.1-29.9 25.3-53.5 58.5-54.9 18.5-.8 39.2 6.3 54.1 18.6.6.5.6.5.7.6s.2.1.5.4h23.3V5.4h-21v19.2l-4.5-2.3c-11.5-8-32.6-16.4-57.6-16.4h-.4c-25.8.1-50.8 10.6-68.7 28.8C13.1 49.4 5.2 67.3 5.5 85.1c.2 17.4 8.1 34.1 22.2 46.9 18.3 16.7 45.1 25.4 71.7 23.2 23.2-1.9 43.5-7.3 57.3-15.2l4.1-2.4-.1 9.3h22.8V90.7h19v73.4h-16.2v21h64v-21h-16.2V90.7h44.2l2.5 14.1h17.7V66.1H125.4v38.7Z"
            />
          </g>
        </svg>
        <div className="brand-name">Georgia Tech</div>
        <div className="brand-divider" />
        <div className="product-name">OSCAR Registration</div>
      </div>
      <div className="account-group">
        <button className="header-icon" type="button" aria-label="Settings">
          <Icon name="gear" size={21} />
        </button>
        <div className="avatar">SN</div>
        <span className="student-name">Student Name</span>
      </div>
    </div>

    <div className="header-actions">
      <button className="term-select" type="button">
        <span>Spring 2027 (latest)</span>
        <Icon name="chevron" size={15} />
      </button>
      <div className="history-group">
        <button className="outline-button history-button" type="button">
          Registration History
        </button>
        <button className="notification-button" type="button" aria-label="Notifications">
          <Icon name="bell" size={20} />
          <span className="notification-badge">1</span>
        </button>
      </div>
    </div>

    <nav className="tabs" aria-label="Registration sections">
      <button
        className={`tab ${activeTab === 'register' ? 'active' : ''}`}
        type="button"
        onClick={() => onTabChange('register')}
      >
        Register
      </button>
      <button
        className={`tab information-tab ${activeTab === 'information' ? 'active' : ''}`}
        type="button"
        onClick={() => onTabChange('information')}
      >
        Registration Information
      </button>
    </nav>
  </header>
  )
}
