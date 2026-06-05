import { pool } from "../config/db.js";

export async function getGardens(req, res) {
  try {
    let rows;
    if (req.user.role === 'ADMIN') {
      [rows] = await pool.query(`
        SELECT gardens.*, users.full_name as owner_name 
        FROM gardens 
        JOIN users ON gardens.user_id = users.user_id
        ORDER BY gardens.created_at DESC
      `);
    } else {
      [rows] = await pool.query("SELECT * FROM gardens WHERE user_id = ? ORDER BY created_at DESC", [req.user.userId]);
    }
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Lỗi máy chủ nội bộ." });
  }
}

export async function createGarden(req, res) {
  try {
    const { name, location, area_sqm, num_trees, status } = req.body;
    if (!name) return res.status(400).json({ success: false, message: "Tên vườn là bắt buộc." });
    
    const [result] = await pool.query(
      "INSERT INTO gardens (user_id, name, location, area_sqm, num_trees, status) VALUES (?, ?, ?, ?, ?, ?)",
      [req.user.userId, name, location || null, area_sqm || null, num_trees || null, status || 'ACTIVE']
    );
    
    const [rows] = await pool.query("SELECT * FROM gardens WHERE garden_id = ?", [result.insertId]);
    res.json({ success: true, garden: rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Lỗi máy chủ nội bộ." });
  }
}

export async function updateGarden(req, res) {
  try {
    const { id } = req.params;
    const { name, location, area_sqm, num_trees, status } = req.body;
    
    if (!name) return res.status(400).json({ success: false, message: "Tên vườn là bắt buộc." });

    // Check ownership or admin
    const [gardenRows] = await pool.query("SELECT * FROM gardens WHERE garden_id = ?", [id]);
    if (gardenRows.length === 0) return res.status(404).json({ success: false, message: "Không tìm thấy vườn." });
    
    const garden = gardenRows[0];
    if (garden.user_id !== req.user.userId && req.user.role !== 'ADMIN') {
      return res.status(403).json({ success: false, message: "Không có quyền chỉnh sửa vườn này." });
    }

    await pool.query(
      "UPDATE gardens SET name = ?, location = ?, area_sqm = ?, num_trees = ?, status = ? WHERE garden_id = ?",
      [name, location || null, area_sqm || null, num_trees || null, status || 'ACTIVE', id]
    );
    
    const [updatedRows] = await pool.query("SELECT * FROM gardens WHERE garden_id = ?", [id]);
    res.json({ success: true, garden: updatedRows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Lỗi máy chủ nội bộ." });
  }
}
