# JMeter Load Test Plans

## Plans
1. `TC08_login_load.jmx` — `POST /api/auth/login` (50 threads, 10s ramp-up, 5 loops = 250 requests; uses `users.csv`)
2. `TC09_history_load.jmx` — `POST /api/auth/login` + `GET /api/review/history?page=1&limit=10` (100 threads, 20s ramp-up)
3. `TC10_submit_load.jmx` — `POST /api/auth/login` + `POST /api/review/submit` with `USE_MOCK_AI=true` (30 threads, 10s ramp-up; flags any HTTP 429 rate-limit responses)

## Non-GUI Execution Commands
Run from `testing/jmeter/`:
```bash
rm -rf results/*.jtl ../reports/jmeter-html/tc08 ../reports/jmeter-html/tc09 ../reports/jmeter-html/tc10

jmeter -n -t TC08_login_load.jmx -l results/TC08_results.jtl -e -o ../reports/jmeter-html/tc08
jmeter -n -t TC09_history_load.jmx -l results/TC09_results.jtl -e -o ../reports/jmeter-html/tc09
jmeter -n -t TC10_submit_load.jmx -l results/TC10_results.jtl -e -o ../reports/jmeter-html/tc10
```
