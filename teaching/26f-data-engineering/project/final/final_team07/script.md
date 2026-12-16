# Script: Multi-Agent LLM System for Port Data Analytics

Lines in [square brackets] are stage directions and are not spoken.
Keep the heading line of each slide as it is; edit only the lines under it.
Timed slides total 7:30, 996 spoken words.

## 1. Title (title) · 8 s · starts 0:00

Hello, everyone. We are Team 7. We will present our multi-agent LLM system for port data analytics.

## 2. Contents (contents) · 9 s · starts 0:08

This is what we will cover: the problem, the system we built, its three stages, the results, and the conclusion.

## 3. Scenario: a simple request (question) · 12 s · starts 0:17

Let’s begin with the problem. Imagine an analyst who receives one simple request: show Busan Port’s monthly container throughput and cargo weight for 2025, in one table.

## 4. Scenario: what he goes through (attempt) · 12 s · starts 0:29

[The file, menu and column names on this slide and the next three are made up for illustration.]

Here is what he goes through with the current Busan Port Authority statistics portal. He finds only fixed tables, downloads two files, and merges them by hand.

## 5. Difficulty 1: fixed tables (fixed-table) · 13 s · starts 0:41

His case shows three common difficulties with the current setup. The first is that every menu item is a fixed table. Here, his two measures are in two different tables.

## 6. Difficulty 2: names and basis (own-names) · 15 s · starts 0:54

The second difficulty is that tables often do not match: each has its own column names and aggregation basis. Here, the month has two names, and one file counts agents, the other cargo types.

## 7. Difficulty 3: merged by hand (by-hand) · 12 s · starts 1:09

The third difficulty is that files are opened separately and merged by hand in Excel. Here, the table needs 24 values: twelve months and two measures.

## 8. Three difficulties and our goal (goal) · 18 s · starts 1:21

To sum up, any question that needs more than one table meets these three difficulties.

That is why our goal for this project was to answer plain-language questions about Busan Port statistics with cited documents, validated SQL, tables and charts.

## 9. What we built (built) · 16 s · starts 1:39

[The drawing follows the assistant’s start screen. The recording comes three slides later.]

So, what did we build? We built a chat assistant for Busan Port statistics. The user can just type the request as it is, and the answer comes back as one table, with charts and an explanation.

## 10. Four agents (stages) · 25 s · starts 1:55

Now, let’s look inside the system. Four agents share the work. The first is the Supervisor, driven by a language model called Solar Open 2 250B.

In stage one, the domain expert agent searches the handbook. In stage two, the SQL agent queries the database. And in stage three, after checks, the visualization agent draws the charts.

## 11. The Supervisor chooses the route (route) · 20 s · starts 2:20

[The picture plays two questions in turn, about 17 seconds in all.]

This animation shows how the Supervisor chooses the route. A question that can be answered from the handbook alone goes to stage one only.

A request like the analyst’s goes to both the handbook and the database, then to checks and charts, to create the answer.

## 12. Demo recording (demo) · 41 s · starts 2:40

[Press → to play. 35 seconds. Talk over it, following the sentence under the video. Press → again to move on.]

Next is a demo of the working system. We shortened the waiting time.

The analyst types the question. The Supervisor chooses the route. Stage two queries the database, and stage one searches the handbook.

Stage three returns one table with twelve rows, both measures side by side. Then it draws two charts, one for each unit: TEU and tonnes.

After that, the analyst asks which month was highest. The answer comes from the same monthly result, in the original units.

[On screen at the end: May for containers, January for cargo weight.]

## 13. Stage 1: handbook to chunks (handbook) · 14 s · starts 3:21

Now, let’s take a closer look at each stage. Stage one’s role is to make domain knowledge searchable. To do that, we created 307 chunks from the 46-page Busan Port statistics handbook.

## 14. Stage 1: a term question (search) · 19 s · starts 3:35

Stage one can answer questions about port terms, such as “What does TEU mean?”

We used BM25 to match words, for exact terms, and BGE-M3 to match meaning, for everyday phrasing. Then we used the BGE reranker to put the best passage first.

## 15. Stage 1: the cited answer (teu) · 10 s · starts 3:54

Then the agent returns an answer that cites the handbook: one 20-foot container is one TEU, and one 40-foot container is two TEU.

## 16. Stage 2: the database (data) · 16 s · starts 4:04

Next, stage two’s role is to answer from the data: Port-MIS monthly finalized statistics, stored in PostgreSQL.

We worked with seven statistics tables and five code tables, about 29.13 million rows from 1992 to 2026.

[If asked: the latest month is June to September 2026, depending on the table.]

## 17. Stage 2: question to SQL (sql) · 14 s · starts 4:20

Here, the SQL agent turns the question into SQL, as in this example.

We used Gemma 4 and trained a LoRA adapter, a small add-on, so that the SQL fits this database.

## 18. Stage 2: 1,000 pairs (pairs) · 12 s · starts 4:34

To train the adapter, we built 1,000 question–SQL pairs from Busan Port Authority work questions: 827 are variations of those questions, and 173 are new.

## 19. Stage 2: checked and split (split) · 14 s · starts 4:46

Then each pair was checked for meaning, and all 1,000 reference queries passed execution.

We split the pairs into three sets: 600 for training, 200 for validation and 200 for testing.

## 20. Stage 3: checks and repair (checks) · 24 s · starts 5:00

Now, stage three’s role is to verify the output, because fluent SQL can still be wrong.

Before a query runs, it is checked against the actual schema. Only read-only SQL is allowed. Old Excel column names are mapped to current database names. A column error sends the real schema back, so the SQL is repaired.

## 21. Stage 3: total, then join (join) · 15 s · starts 5:24

Stage three also totals each source by month before it joins them.

If we join first, each January value is counted twice. If we total first, January is correct: 100 TEU and 800 tonnes.

## 22. Stage 3: outputs (outputs) · 11 s · starts 5:39

Finally, stage three returns a table, Vega-Lite charts and an explanation. Each unit has its own scale, because TEU and tonnes cannot share an axis.

## 23. Result: execution match (match) · 23 s · starts 5:50

Now, let’s turn to the results. First, on the same 200 test questions, SQL execution-result match rose from 63 percent with base Gemma 4 to 89 percent with the LoRA adapter.

Here, a match means the generated query returns the same result as the reference query. Each raised cube is one matched question.

## 24. Result: demo question (values) · 10 s · starts 6:13

Second, for the demo question, all 24 values matched two independent reference queries: the same 24 the analyst filled in by hand.

## 25. Response time (time) · 15 s · starts 6:23

Third, response time grows with the work. A term explanation takes about 15 seconds, a monthly statistics table about 50, and a two-measure comparison table with trend charts, like our demo, about 135.

## 26. Limitation (limit) · 15 s · starts 6:38

We also found a limitation. Among similarly named statistics, the system has chosen a table narrower than the request.

We asked for all ports in Busan, and it returned Busan New Port only.

## 27. Next steps (next) · 14 s · starts 6:53

To conclude, we propose three next steps. For the limitation: describe what each table covers, and add test questions that check the table choice. For speed: reduce the longest response times.

## 28. Closing: before and now (close) · 23 s · starts 7:07

[The file and column names on the left are the made-up ones from the opening.]

Let’s end where we began: one simple request.

Before, it took a portal, two files, and 24 values merged by hand.

[Pause.]

Now, it takes one question. And the answer is one table that can be traced and checked.

That is what we set out to build. Thank you.

## 29. Backup: LoRA training setup (backup-training) · backup, not timed

[Backup. Use only if asked about training.]

This backup slide shows the training setup. We trained a LoRA adapter on Gemma 4 with rank 16, alpha 32 and a learning rate of 5e-5, for 3 epochs, which is 114 steps. We used two RTX A6000 cards with 48 gigabytes each. The run that led to the final checkpoint took about 6 hours 55 minutes.

## 30. Backup: dataset and metric (backup-metric) · backup, not timed

[Backup. Use only if asked about the dataset or the metric.]

This backup slide shows the metric and the dataset. A generated query counts as a match when it returns the same result as the reference query. Both models were scored on the same 200 test questions: 63 percent with base Gemma and 89 percent with the adapter.

The 1,000 pairs were split 600, 200 and 200 for training, validation and testing. 827 pairs are variations of Busan Port Authority work questions, and 173 are new. Each pair was checked for meaning, and every reference query passed execution.
