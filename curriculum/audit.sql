PRAGMA foreign_keys=ON;
CREATE TABLE lesson(id TEXT PRIMARY KEY, stage INTEGER CHECK(stage BETWEEN 1 AND 14), position INTEGER UNIQUE, name TEXT NOT NULL);
CREATE TABLE requirement(lesson TEXT REFERENCES lesson, prior TEXT REFERENCES lesson, PRIMARY KEY(lesson,prior));
CREATE TABLE passage(lesson TEXT REFERENCES lesson, kind TEXT, body TEXT CHECK(length(trim(body))>0));
CREATE VIEW misplaced AS
 SELECT r.* FROM requirement r JOIN lesson a ON a.id=r.lesson JOIN lesson b ON b.id=r.prior WHERE a.position <= b.position;
CREATE VIEW repetitions AS
 SELECT lesson,body,count(*) AS copies FROM passage WHERE length(body)>45 GROUP BY lesson,body HAVING count(*)>1;
CREATE VIEW stage_summary AS
 SELECT stage,count(*) AS lessons FROM lesson GROUP BY stage ORDER BY stage;
