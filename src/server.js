require("dotenv").config();
const express = require("express");
const promClient = require("prom-client");

const app = express();

const authorRoutes = require("./routes/author.routes");
const bookRoutes = require("./routes/book.routes");

app.use(express.json());

const register = new promClient.Registry();
promClient.collectDefaultMetrics({ register });

const httpRequestsCounter = new promClient.Counter({
  name: "http_requests_total",
  help: "Total number of http requests",
  labelNames: ["method", "route", "status"],
});

const httpRequestsDuration = new promClient.Histogram({
  name: "http_request_duration_seconds",
  help: "Duration of HTTP requests in seconds",
  labelNames: ["method", "route", "status"],
  buckets: [0.1, 0.3, 0.5, 1, 2, 5], // seconds
});

register.registerMetric(httpRequestsCounter);
register.registerMetric(httpRequestsDuration);

app.get("/metrics", async (req, res) => {
  res.set("Content-Type", register.contentType);
  res.end(await register.metrics());
});

app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    const duration = (Date.now() - start) / 1000;
    const labels = {
      method: req.method,
      route: req.path,
      status: res.statusCode,
    };
    httpRequestsCounter.inc(labels);
    httpRequestsDuration.observe(labels, duration);
  });
  next();
});

app.use("/api/author", authorRoutes);
app.use("/api/book", bookRoutes);

app.listen(3000, () => console.log(`listening!`));
