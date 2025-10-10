import db from ".db.js"

db.prepare(
    `CREATE TABLE IF NOT EXISTS users(
    id INTEGER PRIMARY KEY AUTOINCREMENT
    name TEXT,
    email TEXT,
    password TEXT)`
).run();

/**
 * fetch users data from database
 * @returns all users data as an array
 */
export const getUsers=()=>db.prepare("select * from users").all();
/**
 * fetch one user data by id
 * @param {Number} id 
 * @returns one user data as an object
 */
export const getUsersById=(id)=>db.prepare("select * from users where id=?").get(id);
/**
 * fetch one user data by email
 * @param {String} email 
 * @returns one users data as an object
 */

export const getUserByEmail=(email)=>db.prepare("select * from users where email=?").get(email);
export const saveUser=(name, email, password)=>db.prepare("insert into users(name, email,password) values(?,?,?)").run(name, email, password);
export const updateUser=(id, name, email, password)=>db.prepare("update users set name = ?, email = ?, password = ? where id = ?").run(name, email, password, id);
export const deleteUser=(id)=>db.prepare("delete from users where id=?").run(id);



