"""Build the result file for the Enterprise Data Intelligence Agent browser demo.

The browser demo runs a TypeScript port of the repo's offline planner (lib/eaa/planner.ts).
The planner turns a question into SQL in the browser. This script runs the same planner
(the Python original) over a fixed list of question patterns, executes each distinct SQL
query once on the project's synthetic DuckDB warehouse in read-only mode, and saves the
rows to public/demo/eaa-results.json, keyed by the exact SQL text.

In the browser, a question is answered only when its SQL is in that file. Anything else
gets an honest "this browser demo only handles these questions" reply.

Run it from the site root:
  PYTHONPATH=<app repo>/backend python scripts/eaa-demo/build_demo_data.py <app repo>

It also writes a reference file (answers computed by the Python agents) that
scripts/eaa-demo/parity.mjs uses to check the TypeScript port gives the same output.
"""

from __future__ import annotations

import json
import sys
from datetime import date, datetime
from pathlib import Path

import duckdb
import pandas as pd

APP = Path(sys.argv[1]).resolve()
sys.path.insert(0, str(APP / "backend"))

from app.agents.validation import validate_numbers  # noqa: E402
from app.llm.offline import route, summarize, write_sql  # noqa: E402
from app.tools import analytics  # noqa: E402
from app.tools.catalog import DATA_AS_OF, resolve_relative_dates, schema_text, select_tables  # noqa: E402

OUT = Path(__file__).resolve().parents[2] / "public" / "demo" / "eaa-results.json"
REF = Path(sys.argv[2]) if len(sys.argv) > 2 else Path("eaa-reference.json")

RANGES = ["", " last quarter", " this quarter", " last month", " this year", " last year", " for the last 12 months", " for the last 6 months", " for the last 3 months"]
REGIONS = ["", " in the North region", " in the South region", " in the East region", " in the West region", " in the Central region"]

questions: list[str] = []
for r in RANGES:
    questions += [
        f"What was our total revenue{r}?",
        f"Show revenue by region{r}",
        f"Show revenue by product category{r}",
        f"Show monthly revenue{r}",
    ]
    for reg in REGIONS:
        for n in ("", " 3", " 5", " 10"):
            questions.append(f"What are the top{n} products by revenue{reg}{r}?")
for n in ("", " 5", " 10", " 20"):
    questions.append(f"Which customers have a high churn risk? Show the top{n}" if n else "Which customers have a high churn risk?")
questions += [
    "How many high churn risk customers are in each region?",
    "How many high churn risk customers are in each segment?",
    "What is the 30 day readmission rate by department?",
    "What is the 30 day readmission rate by hospital?",
    "What is the average length of stay by department?",
    "Show the monthly claims trend",
    "Show the monthly claims trend for this year",
    "Show the monthly claims trend for last year",
    "Show the monthly claims trend for the last 12 months",
    "Show claims by claim type",
    "How many claims are in each status?",
    "Identify anomalies in daily sales revenue",
    "Identify anomalies in daily claims",
    "Show active policies and annual premium by product line",
]

con = duckdb.connect(str(APP / "data" / "warehouse.duckdb"), read_only=True)


def col_type(s: pd.Series) -> str:
    if pd.api.types.is_datetime64_any_dtype(s):
        return "date"
    if pd.api.types.is_bool_dtype(s):
        return "bool"
    if pd.api.types.is_numeric_dtype(s):
        return "number"
    if len(s.dropna()) and isinstance(s.dropna().iloc[0], date | datetime):
        return "date"
    return "string"


def cell(v, t):
    if v is None or (isinstance(v, float) and pd.isna(v)):
        return None
    if t == "date":
        return pd.Timestamp(v).date().isoformat()
    if t == "number":
        f = float(v)
        return int(f) if f.is_integer() else f
    return v if t == "bool" else str(v)


results: dict[str, dict] = {}
reference = []
for q in questions:
    plan = route(q)
    dates = resolve_relative_dates(q)
    sql = write_sql(q, dates, schema_text(select_tables(q)))
    if sql not in results:
        df = con.sql(sql).df()
        types = [col_type(df[c]) for c in df.columns]
        rows = [[cell(v, t) for v, t in zip(r, types)] for r in df.itertuples(index=False, name=None)]
        results[sql] = {"columns": list(df.columns), "types": types, "rows": rows}
    df = con.sql(sql).df()
    anomaly_q = any(w in q.lower() for w in ("anomal", "spike", "unusual", "outlier"))
    facts = json.loads(json.dumps(analytics.analyze(df, look_for_anomalies=anomaly_q), default=str))
    answer = summarize(q, facts)
    rows_rec = json.loads(df.head(200).to_json(orient="records", date_format="iso"))
    val = validate_numbers(answer, [facts, rows_rec, q, sql, [len(df), 15]])
    chart = analytics.choose_chart(df, q)
    reference.append(
        {"question": q, "plan": plan, "dates": dates, "sql": sql, "answer": answer, "validation": val["passed"], "chart": chart["type"] if chart else None}
    )

OUT.parent.mkdir(parents=True, exist_ok=True)
payload = {
    "note": "Rows from the Enterprise Data Intelligence Agent synthetic DuckDB warehouse, one entry per SQL query the offline planner can write for the demo questions. Built by scripts/eaa-demo/build_demo_data.py.",
    "dataAsOf": DATA_AS_OF.isoformat(),
    "queries": results,
}
OUT.write_text(json.dumps(payload, separators=(",", ":")))
REF.write_text(json.dumps(reference, indent=1))
print(f"{len(questions)} questions, {len(results)} distinct queries, {OUT.stat().st_size:,} bytes -> {OUT}")
