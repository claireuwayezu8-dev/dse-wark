import {db} from '../config/db.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();


export const register = async (req, res) => {
    try {
      const {name, email, password} = req.body;
      
      // Validate input
      if (!name || !email || !password) {
        return res.status(400).json({ error: "name, email, and password are required" });
      }
      
      const hash = bcrypt.hashSync(password, 10);
      
      // Insert user with promise-based query
      const [result] = await db.query(
        "INSERT INTO users(name, email, password) VALUES (?, ?, ?)",
        [name, email, hash]
      );
      
      return res.json({ message: "user created successfully", userId: result.insertId });
    } catch (err) {
      console.error('Register error:', err);
      if (err.code === 'ER_DUP_ENTRY') {
        return res.status(400).json({ error: "Email already exists" });
      }
      return res.status(500).json({ error: `failed to create account: ${err.message}` });
    }
};

// login
export const login = async (req, res) => {
    try {
      const {email, password} = req.body;
      
      if (!email || !password) {
        return res.status(400).json({ error: "email and password are required" });
      }
      
      const [result] = await db.query(
        "SELECT id, email, password FROM users WHERE email = ?",
        [email]
      );
      
      if (result.length === 0) {
        return res.status(401).json({ message: 'user not found' });
      }
      
      const match = bcrypt.compareSync(password, result[0].password);
      if (!match) {
        return res.status(401).json({ message: 'incorrect password' });
      }
      
      const token = jwt.sign(
        { id: result[0].id, email: result[0].email },
        process.env.JWT_TOKEN,
        { expiresIn: '1d' }
      );
      
      res.json({ message: "login successfully", token });
    } catch (err) {
      console.error('Login error:', err);
      return res.status(500).json({ error: `login failed: ${err.message}` });
    }
};

