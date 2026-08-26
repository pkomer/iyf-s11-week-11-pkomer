const Database = require('better-sqlite3');

const db = new Database('database.db');

db.exec(`
    CREATE TABLE users (
        id INTEGER PRIMARY KEY,
        username TEXT NOT NULL
    );

    INSERT INTO users (username) VALUES
        ('maisori'),
        ('amina');
`);

const postsWithUsers = db.prepare(`
    SELECT posts.title, posts.likes, users.username
    FROM posts
    JOIN users ON posts.author = users.username
`).all();

console.log('Posts with their users:');
console.log(postsWithUsers);

db.close();