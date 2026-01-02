const { MongoClient } = require('mongodb');
const dotenv = require('dotenv')
dotenv.config()

const url = process.env.url;
const dbName = 'deepThoughtDB';
const client = new MongoClient(url);


let db;

async function connectDB() {
    try {
        await client.connect();
        console.log('DataBase successfully connected from config/db.js');
        db = client.db(dbName);
        return db;
    } catch (error) {
        console.error('MongoDB connection error',error);
        process.exit(1);
    }
}

const getDB = () => db;

module.exports = { connectDB, getDB };
