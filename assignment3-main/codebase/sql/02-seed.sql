DELETE FROM prod.mail;

INSERT INTO prod.mail(name, message, userId) VALUES
('Welcome to your inbox', 'This sample message is available for user1 in the prod schema.', 1),
('Assignment reminder', 'Remember to test the login, mail list, and create-mail flow before submitting.', 1),
('Team update', 'This sample message belongs to user2 so you can verify that accounts stay separate.', 2);

DROP TABLE IF EXISTS test.mail;

CREATE TABLE test.mail (
    id SERIAL PRIMARY KEY,
    name VARCHAR,
    message VARCHAR,
    userId INT
);

INSERT INTO test.mail(name, message, userId) VALUES
('test1', 'A brief email message', 1),
('test2', 'A test email message', 1),
('test3', 'A short email message', 2);
