import * as fs from 'fs';
import * as path from 'path';

export interface PerformanceReport {
    pageName: string;
    pageUrl: string;
    timestamp: string;
    viewport: string;
    scores: {
        performance: number;
        accessibility: number;
        bestPractices: number;
        seo: number;
    };
    metrics: {
        firstContentfulPaint: number;
        largestContentfulPaint: number;
        totalBlockingTime: number;
        cumulativeLayoutShift: number;
        speedIndex: number;
        timeToInteractive: number;
    };
    passed: boolean;
}

export interface PerformanceThresholds {
    performance: number;
    accessibility: number;
    'best-practices': number;
    seo: number;
    fcp: number;
    lcp: number;
    tbt: number;
    cls: number;
    speedIndex: number;
    tti: number;
}

export class PerformanceReporter {
    private tempFilePath: string;
    private thresholds: PerformanceThresholds;

    constructor(thresholds: PerformanceThresholds) {
        this.tempFilePath = path.join(process.cwd(), 'performance-reports', 'metrics-temp.json');
        this.thresholds = thresholds;
    }

    /**
     * Add a performance report to the temporary storage
     */
    addReport(report: PerformanceReport): void {
        const reportDir = path.dirname(this.tempFilePath);
        if (!fs.existsSync(reportDir)) {
            fs.mkdirSync(reportDir, { recursive: true });
        }

        let allReports: PerformanceReport[] = [];
        if (fs.existsSync(this.tempFilePath)) {
            try {
                const content = fs.readFileSync(this.tempFilePath, 'utf-8');
                allReports = JSON.parse(content);
            } catch (error) {
                console.log('Creating new performance metrics file...');
                allReports = [];
            }
        }

        allReports.push(report);
        fs.writeFileSync(this.tempFilePath, JSON.stringify(allReports, null, 2));
    }

    /**
     * Clear the temporary metrics file
     */
    clearTempFile(): void {
        if (fs.existsSync(this.tempFilePath)) {
            fs.unlinkSync(this.tempFilePath);
            console.log('🧹 Cleared previous performance metrics file');
        }
    }

    /**
     * Generate consolidated HTML report from all collected metrics
     */
    generateHtmlReport(): string | undefined {
        if (!fs.existsSync(this.tempFilePath)) {
            console.log('No performance metrics file found, skipping report generation');
            return undefined;
        }

        const content = fs.readFileSync(this.tempFilePath, 'utf-8');
        const reports: PerformanceReport[] = JSON.parse(content);
        const reportDir = path.join(process.cwd(), 'performance-reports');

        if (!fs.existsSync(reportDir)) {
            fs.mkdirSync(reportDir, { recursive: true });
        }

        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const reportPath = path.join(reportDir, `performance-report-${timestamp}.html`);

        const avgPerformance = reports.reduce((sum, r) => sum + r.scores.performance, 0) / reports.length;
        const failedPages = reports.filter((r) => !r.passed).length;

        console.log(`\n📊 Generating consolidated performance report with ${reports.length} pages tested...`);

        const html = this.buildHtmlContent(reports, avgPerformance, failedPages);

        fs.writeFileSync(reportPath, html, 'utf-8');
        console.log(`\n📊 Performance report saved: ${reportPath}`);
        console.log(`🔗 Open in browser: file://${reportPath.replace(/\\/g, '/')}`);

        return reportPath;
    }

    /**
     * Delete the temporary metrics file after report generation
     */
    cleanupTempFile(): void {
        if (fs.existsSync(this.tempFilePath)) {
            fs.unlinkSync(this.tempFilePath);
        }
    }

    /**
     * Build the HTML content for the performance report
     */
    private buildHtmlContent(reports: PerformanceReport[], avgPerformance: number, failedPages: number): string {
        return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Performance Test Report</title>
    <style>
        ${this.getStyles()}
    </style>
</head>
<body>
    <div class="container">
        ${this.buildHeader()}
        ${this.buildSummary(reports.length, avgPerformance, failedPages)}
        ${this.buildLegend()}
        ${reports.map((report) => this.buildPageSection(report)).join('')}
        ${this.buildFooter()}
    </div>
</body>
</html>`;
    }

    private getStyles(): string {
        return `
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif; margin: 0; padding: 20px; background: #f5f5f5; }
        .container { max-width: 1200px; margin: 0 auto; background: white; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; border-radius: 8px 8px 0 0; }
        .header h1 { margin: 0; font-size: 2.5rem; }
        .header .subtitle { margin: 10px 0 0 0; opacity: 0.9; font-size: 1.1rem; }
        .summary { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; padding: 30px; }
        .stat-card { background: #f8f9fa; padding: 20px; border-radius: 6px; border-left: 4px solid #007bff; }
        .stat-number { font-size: 2rem; font-weight: bold; color: #007bff; margin: 0; }
        .stat-label { color: #6c757d; font-size: 0.9rem; margin: 5px 0 0 0; }
        .passed { border-left-color: #28a745; }
        .passed .stat-number { color: #28a745; }
        .failed { border-left-color: #dc3545; }
        .failed .stat-number { color: #dc3545; }
        .page-section { margin: 20px 30px; border: 1px solid #dee2e6; border-radius: 8px; overflow: hidden; }
        .page-header { padding: 20px; background: #f8f9fa; border-bottom: 2px solid #dee2e6; }
        .page-title { font-size: 1.5rem; margin: 0 0 10px 0; color: #333; }
        .page-meta { color: #6c757d; font-size: 0.9rem; }
        .scores { display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px; padding: 20px; background: white; }
        .score-item { text-align: center; }
        .score-circle { width: 80px; height: 80px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 10px; font-size: 1.5rem; font-weight: bold; color: white; }
        .score-label { font-size: 0.85rem; color: #6c757d; text-transform: uppercase; }
        .metrics { padding: 20px; background: #f8f9fa; }
        .metrics-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 15px; }
        .metric-item { background: white; padding: 15px; border-radius: 6px; border-left: 3px solid #007bff; }
        .metric-value { font-size: 1.3rem; font-weight: bold; color: #333; margin: 5px 0; }
        .metric-label { font-size: 0.85rem; color: #6c757d; }
        .metric-threshold { font-size: 0.75rem; color: #6c757d; margin-top: 5px; }
        .pass { border-left-color: #28a745; }
        .fail { border-left-color: #dc3545; }
        .timestamp { text-align: center; padding: 20px; color: #6c757d; border-top: 1px solid #eee; }
        .legend { padding: 20px 30px; background: #f8f9fa; margin: 20px 30px; border-radius: 6px; }
        .legend h3 { margin: 0 0 15px 0; font-size: 1.1rem; }
        .legend-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px; font-size: 0.85rem; }
        `;
    }

    private buildHeader(): string {
        return `
        <div class="header">
            <h1>⚡ Performance Test Report</h1>
            <p class="subtitle">Core Web Vitals & Lighthouse Analysis</p>
        </div>`;
    }

    private buildSummary(pageCount: number, avgPerformance: number, failedPages: number): string {
        return `
        <div class="summary">
            <div class="stat-card">
                <p class="stat-number">${pageCount}</p>
                <p class="stat-label">Pages Tested</p>
            </div>
            <div class="stat-card">
                <p class="stat-number">${Math.round(avgPerformance)}</p>
                <p class="stat-label">Avg Performance Score</p>
            </div>
            <div class="stat-card passed">
                <p class="stat-number">${pageCount - failedPages}</p>
                <p class="stat-label">Passed</p>
            </div>
            <div class="stat-card ${failedPages > 0 ? 'failed' : ''}">
                <p class="stat-number">${failedPages}</p>
                <p class="stat-label">Failed</p>
            </div>
        </div>`;
    }

    private buildLegend(): string {
        return `
        <div class="legend">
            <h3>Performance Thresholds</h3>
            <div class="legend-grid">
                <div>📊 Performance Score: ≥${this.thresholds.performance}</div>
                <div>⚡ FCP (First Contentful Paint): <${this.thresholds.fcp}ms</div>
                <div>🎨 LCP (Largest Contentful Paint): <${this.thresholds.lcp}ms</div>
                <div>⏱️ TBT (Total Blocking Time): <${this.thresholds.tbt}ms</div>
                <div>📐 CLS (Cumulative Layout Shift): <${this.thresholds.cls}</div>
                <div>🚀 Speed Index: <${this.thresholds.speedIndex}ms</div>
                <div>✨ TTI (Time to Interactive): <${this.thresholds.tti}ms</div>
            </div>
        </div>`;
    }

    private buildPageSection(report: PerformanceReport): string {
        return `
            <div class="page-section">
                ${this.buildPageHeader(report)}
                ${this.buildScores(report)}
                ${this.buildMetrics(report)}
                ${this.buildConsoleOutput(report)}
            </div>`;
    }

    private buildPageHeader(report: PerformanceReport): string {
        return `
                <div class="page-header">
                    <h2 class="page-title">📄 ${report.pageName}</h2>
                    <p class="page-meta">
                        <strong>URL:</strong> ${report.pageUrl} | 
                        <strong>Viewport:</strong> ${report.viewport} |
                        <strong>Tested:</strong> ${new Date(report.timestamp).toLocaleString()} |
                        <strong>Status:</strong> ${report.passed ? '✅ Passed' : '❌ Failed'}
                    </p>
                </div>`;
    }

    private buildScores(report: PerformanceReport): string {
        return `
                <div class="scores">
                    <div class="score-item">
                        <div class="score-circle" style="background-color: ${this.getScoreColor(report.scores.performance)}">
                            ${Math.round(report.scores.performance)}
                        </div>
                        <div class="score-label">Performance</div>
                    </div>
                    <div class="score-item">
                        <div class="score-circle" style="background-color: ${this.getScoreColor(report.scores.accessibility)}">
                            ${Math.round(report.scores.accessibility)}
                        </div>
                        <div class="score-label">Accessibility</div>
                    </div>
                    <div class="score-item">
                        <div class="score-circle" style="background-color: ${this.getScoreColor(report.scores.bestPractices)}">
                            ${Math.round(report.scores.bestPractices)}
                        </div>
                        <div class="score-label">Best Practices</div>
                    </div>
                    <div class="score-item">
                        <div class="score-circle" style="background-color: ${this.getScoreColor(report.scores.seo)}">
                            ${Math.round(report.scores.seo)}
                        </div>
                        <div class="score-label">SEO</div>
                    </div>
                </div>`;
    }

    private buildMetrics(report: PerformanceReport): string {
        return `
                <div class="metrics">
                    <div class="metrics-grid">
                        ${this.buildMetricItem('First Contentful Paint (FCP)', report.metrics.firstContentfulPaint, this.thresholds.fcp, true, 's')}
                        ${this.buildMetricItem('Largest Contentful Paint (LCP)', report.metrics.largestContentfulPaint, this.thresholds.lcp, true, 's')}
                        ${this.buildMetricItem('Total Blocking Time (TBT)', report.metrics.totalBlockingTime, this.thresholds.tbt, true, 'ms')}
                        ${this.buildMetricItem('Cumulative Layout Shift (CLS)', report.metrics.cumulativeLayoutShift, this.thresholds.cls, true, '')}
                        ${this.buildMetricItem('Speed Index', report.metrics.speedIndex, this.thresholds.speedIndex, true, 's')}
                        ${this.buildMetricItem('Time to Interactive (TTI)', report.metrics.timeToInteractive, this.thresholds.tti, true, 's')}
                    </div>
                </div>`;
    }

    private buildMetricItem(label: string, value: number, threshold: number, inverse: boolean, unit: string): string {
        const passed = inverse ? value <= threshold : value >= threshold;
        const displayValue =
            unit === 's' ? (value / 1000).toFixed(2) : unit === 'ms' ? Math.round(value) : value.toFixed(3);
        const thresholdValue = unit === 's' ? (threshold / 1000).toFixed(1) : threshold;

        return `
                        <div class="metric-item ${passed ? 'pass' : 'fail'}">
                            <div class="metric-label">${label}</div>
                            <div class="metric-value">
                                ${passed ? '✅' : '❌'}
                                ${displayValue}${unit}
                            </div>
                            <div class="metric-threshold">Target: <${thresholdValue}${unit}</div>
                        </div>`;
    }

    private buildConsoleOutput(report: PerformanceReport): string {
        return `
                <div style="padding: 20px; background: #f8f9fa; border-top: 1px solid #dee2e6; font-family: monospace; font-size: 0.9rem;">
                    <div style="margin-bottom: 10px; font-weight: bold; color: #333;">Console Output:</div>
                    <div style="background: #1e1e1e; color: #d4d4d4; padding: 15px; border-radius: 4px; line-height: 1.6;">
                        <div>⚡ Performance Score: ${Math.round(report.scores.performance)}/100</div>
                        <div>♿ Accessibility Score: ${Math.round(report.scores.accessibility)}/100</div>
                        <div>✨ Best Practices Score: ${Math.round(report.scores.bestPractices)}/100</div>
                        <div>🔍 SEO Score: ${Math.round(report.scores.seo)}/100</div>
                        <div>📊 FCP: ${(report.metrics.firstContentfulPaint / 1000).toFixed(2)}s</div>
                        <div>🎨 LCP: ${(report.metrics.largestContentfulPaint / 1000).toFixed(2)}s</div>
                        <div>⏱️  TBT: ${Math.round(report.metrics.totalBlockingTime)}ms</div>
                        <div>📐 CLS: ${report.metrics.cumulativeLayoutShift.toFixed(3)}</div>
                        <div>🚀 Speed Index: ${(report.metrics.speedIndex / 1000).toFixed(2)}s</div>
                        <div>✨ TTI: ${(report.metrics.timeToInteractive / 1000).toFixed(2)}s</div>
                    </div>
                </div>`;
    }

    private buildFooter(): string {
        return `
        <div class="timestamp">
            Report generated on ${new Date().toLocaleString()}
        </div>`;
    }

    private getScoreColor(score: number): string {
        if (score >= 90) return '#0cce6b';
        if (score >= 50) return '#ffa400';
        return '#ff4e42';
    }
}
