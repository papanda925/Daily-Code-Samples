CREATE TABLE readings(site TEXT, department TEXT, value INTEGER);
INSERT INTO readings VALUES ('北','A',12),('中央','A',0),('南','A',18),('西','B',0),('東','B',NULL);
SELECT site, value, NULLIF(value, 0) AS measured
FROM readings;
SELECT department, COUNT(*) AS rows_total,
       COUNT(NULLIF(value, 0)) AS measured_count,
       AVG(value) AS raw_average,
       AVG(NULLIF(value, 0)) AS measured_average
FROM readings
GROUP BY department
ORDER BY department;
