// ... existing code ...

  renderReports() {
    const institutes = this.data.institutes || []
    const hours = this.data.hours || []
    
    const currentYear = new Date().getFullYear()
    const currentMonth = new Date().toISOString().slice(0, 7)
    
    // Calculate statistics
    const stats = this.calculateReportStats(hours, institutes)
    
    return `
      <div class="reports-page">
        <div class="page-header">
          <h2>${this.currentLang === "ar" ? "التقارير والإحصائيات" : "Reports & Analytics"}</h2>
          <div class="report-controls">
            <select id="report-period" onchange="app.updateReportPeriod()">
              <option value="current-month">${this.currentLang === "ar" ? "الشهر الحالي" : "Current Month"}</option>
              <option value="current-year">${this.currentLang === "ar" ? "السنة الحالية" : "Current Year"}</option>
              <option value="custom">${this.currentLang === "ar" ? "فترة مخصصة" : "Custom Period"}</option>
            </select>
            <button class="btn" onclick="app.exportReport()">
              📊 ${this.currentLang === "ar" ? "تصدير التقرير" : "Export Report"}
            </button>
          </div>
        </div>

        <div class="reports-overview">
          <div class="overview-cards">
            <div class="overview-card">
              <div class="card-icon">⏱️</div>
              <div class="card-info">
                <h3>${stats.totalHours}</h3>
                <p>${this.currentLang === "ar" ? "إجمالي الساعات" : "Total Hours"}</p>
              </div>
            </div>
            
            <div class="overview-card">
              <div class="card-icon">💰</div>
              <div class="card-info">
                <h3>${stats.totalEarnings.toLocaleString()}</h3>
                <p>${this.currentLang === "ar" ? "إجمالي الأرباح" : "Total Earnings"}</p>
              </div>
            </div>
            
            <div class="overview-card">
              <div class="card-icon">🏛️</div>
              <div class="card-info">
                <h3>${stats.officialEarnings.toLocaleString()}</h3>
                <p>${this.currentLang === "ar" ? "أرباح المعاهد الرسمية" : "Official Institutes"}</p>
              </div>
            </div>
            
            <div class="overview-card">
              <div class="card-icon">🏫</div>
              <div class="card-info">
                <h3>${stats.privateEarnings.toLocaleString()}</h3>
                <p>${this.currentLang === "ar" ? "أرباح المعاهد الخاصة" : "Private Institutes"}</p>
              </div>
            </div>
          </div>
        </div>

        <div class="reports-content">
          <div class="report-section">
            <h3>${this.currentLang === "ar" ? "توزيع الأرباح حسب نوع المعهد" : "Earnings Distribution by Institute Type"}</h3>
            <div class="chart-container">
              <canvas id="earnings-chart" width="400" height="200"></canvas>
            </div>
          </div>

          <div class="report-section">
            <h3>${this.currentLang === "ar" ? "المعاهد الخاصة - التقرير الشهري" : "Private Institutes - Monthly Report"}</h3>
            <div class="institutes-report">
              ${this.renderPrivateInstitutesReport(stats.privateInstitutes)}
            </div>
          </div>

          <div class="report-section">
            <h3>${this.currentLang === "ar" ? "المعاهد الرسمية - التقرير السنوي" : "Official Institutes - Annual Report"}</h3>
            <div class="institutes-report">
              ${this.renderOfficialInstitutesReport(stats.officialInstitutes)}
            </div>
          </div>

          <div class="report-section">
            <h3>${this.currentLang === "ar" ? "ال
