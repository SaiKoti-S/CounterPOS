package com.CounterPOS.Backend.report;

import java.util.List;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
class DashboardController {
    private final JdbcClient db;

    DashboardController(JdbcClient db) { this.db = db; }

    record Summary(long todayCents, long todayOrders, long monthCents, long lastMonthCents) {}
    record Sale(String receiptNo, String createdAt, long totalCents) {}
    record Low(String name, int stockQty) {}
    record Dashboard(Summary summary, List<Sale> latest, List<Low> lowStock) {}

    @GetMapping("/api/dashboard")
    Dashboard dashboard() {
        var summary = db.sql("""
            WITH s AS (SELECT total_cents, date(created_at, 'localtime') AS d
                       FROM sales WHERE status = 'COMPLETED'),
                 t AS (SELECT date('now', 'localtime') AS today)
            SELECT
              COALESCE(SUM(CASE WHEN d = today THEN total_cents END), 0) AS today_cents,
              COUNT(CASE WHEN d = today THEN 1 END) AS today_orders,
              COALESCE(SUM(CASE WHEN d >= date(today, 'start of month') THEN total_cents END), 0) AS month_cents,
              COALESCE(SUM(CASE WHEN d >= date(today, 'start of month', '-1 month')
                             AND d < date(today, 'start of month') THEN total_cents END), 0) AS last_month_cents
            FROM t LEFT JOIN s ON 1 = 1
            """).query(Summary.class).single();

        var latest = db.sql("""
            SELECT receipt_no, datetime(created_at, 'localtime') AS created_at, total_cents
            FROM sales WHERE status = 'COMPLETED' ORDER BY id DESC LIMIT 5
            """).query(Sale.class).list();

        var low = db.sql("""
            SELECT name, stock_qty FROM products
            WHERE active = 1 AND stock_qty <= low_stock ORDER BY stock_qty
            """).query(Low.class).list();

        return new Dashboard(summary, latest, low);
    }
}