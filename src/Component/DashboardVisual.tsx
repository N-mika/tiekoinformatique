const DashboardVisual = () => {
  return (
    <div className="hero-visual" aria-label="Aperçu conceptuel d'une application SaaS responsive">
      <div className="tech-chip chip-react">React</div>
      <div className="tech-chip chip-vue">Vue</div>
      <div className="tech-chip chip-node">Node</div>
      <div className="laptop">
        <div className="laptop-screen">
          <div className="dashboard">
            <aside className="dash-side">
              <span className="dash-logo">T</span>
              {[0, 1, 2, 3, 4].map((item) => (
                <i key={item} className={item === 0 ? "active" : ""} />
              ))}
            </aside>
            <div className="dash-main">
              <div className="dash-top">
                <span>Vue d’ensemble</span>
                <div className="dash-avatar" />
              </div>
              <div className="dash-stats">
                <div>
                  <small>PROJETS ACTIFS</small>
                  <b>12</b>
                  <em>+ 18%</em>
                </div>
                <div>
                  <small>PERFORMANCE</small>
                  <b>98%</b>
                  <em>Optimale</em>
                </div>
                <div>
                  <small>ÉQUIPE</small>
                  <b>08</b>
                  <em>En ligne</em>
                </div>
              </div>
              <div className="dash-content">
                <div className="chart-card">
                  <div className="chart-head">
                    <span>Progression</span>
                    <small>6 derniers mois</small>
                  </div>
                  <div className="chart">
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                    <svg viewBox="0 0 320 110" preserveAspectRatio="none">
                      <path d="M0 95 C35 84,45 85,70 70 S105 72,130 45 S165 62,195 32 S230 48,260 22 S295 28,320 5" />
                    </svg>
                  </div>
                </div>
                <div className="activity-card">
                  <span>Activité récente</span>
                  {[0, 1, 2].map((item) => (
                    <i key={item} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="laptop-base" />
      </div>
      <div className="phone">
        <div className="phone-notch" />
        <div className="phone-app">
          <div className="phone-head">
            <span>Bonjour</span>
            <i />
          </div>
          <div className="phone-card">
            <small>Performance</small>
            <b>98,4%</b>
            <span>+ 12,8%</span>
          </div>
          <div className="phone-label">Vos projets</div>
          {[
            ["Site e-commerce", "82%"],
            ["Application web", "64%"],
          ].map(([name, value]) => (
            <div className="phone-row" key={name}>
              <i />
              <span>
                {name}
                <small>{value} complété</small>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default DashboardVisual;