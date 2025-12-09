
import {db} from "../config/db.js";
import dotenv from 'dotenv';
dotenv.config();

// get all items
export const getAllItems = async (req, res) => {
    try {
      const [result] = await db.query("SELECT * FROM items");
      return res.json({items: result});
    } catch (err) {
      console.error('Get items error:', err);
      return res.status(500).json({error: `database error: ${err.message}`});
    }
};

// create item (was incorrectly named getItemById)
export const createItem = async (req, res) => {
    try {
      const {title, description} = req.body;
      
      // validate input
      if (!title || !description) {
        return res.status(400).json({error: "title and description are required"});
      }
      
      const [result] = await db.query(
        "INSERT INTO items(title, description) VALUES (?, ?)",
        [title, description]
      );
      
      return res.status(201).json({
        message: "item created successfully",
        itemId: result.insertId
      });
    } catch (err) {
      console.error('Create item error:', err);
      return res.status(500).json({error: `failed to create item: ${err.message}`});
    }
};

// update item
export const updateItem = async (req, res) => {
    try {
      const {id} = req.params;
      const {title, description} = req.body;
      
      if (!title || !description) {
        return res.status(400).json({error: "title and description are required"});
      }
      
      await db.query(
        "UPDATE items SET title=?, description=? WHERE id=?",
        [title, description, id]
      );
      
      return res.status(200).json({message: 'item updated successfully'});
    } catch (err) {
      console.error('Update item error:', err);
      return res.status(500).json({error: `failed to update item: ${err.message}`});
    }
};

// delete item
export const deleteItem = async (req, res) => {
    try {
      const {id} = req.params;
      
      await db.query("DELETE FROM items WHERE id=?", [id]);
      
      return res.status(200).json({message: 'item deleted successfully'});
    } catch (err) {
      console.error('Delete item error:', err);
      return res.status(500).json({error: `failed to delete item: ${err.message}`});
    }
};