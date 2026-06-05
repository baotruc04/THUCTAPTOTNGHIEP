import { pool } from "../config/db.js";

export async function getChatSessions(req, res) {
  try {
    const [rows] = await pool.query(
      "SELECT s.*, (SELECT content FROM messages m WHERE m.session_id = s.session_id ORDER BY m.created_at DESC LIMIT 1) as last_message FROM chat_sessions s WHERE s.user_id = ? ORDER BY s.created_at DESC",
      [req.user.userId]
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Lỗi máy chủ nội bộ." });
  }
}

export async function sendMessage(req, res) {
  try {
    const { sessionId, content } = req.body;
    let currentSessionId = sessionId;
    
    if (!currentSessionId) {
      // Create new session
      const [result] = await pool.query(
        "INSERT INTO chat_sessions (user_id, title) VALUES (?, ?)",
        [req.user.userId, content.substring(0, 30)]
      );
      currentSessionId = result.insertId;
    }

    // Insert user message
    await pool.query(
      "INSERT INTO messages (session_id, sender, content) VALUES (?, 'USER', ?)",
      [currentSessionId, content]
    );

    // Mock AI response
    const botResponse = "Theo dữ liệu tôi phân tích, để chăm sóc cây mít tốt bạn nên bón phân NPK định kỳ 2 tháng 1 lần và phun thuốc phòng ngừa sâu đục quả. Cần tư vấn thêm gì không?";
    
    await pool.query(
      "INSERT INTO messages (session_id, sender, content) VALUES (?, 'BOT', ?)",
      [currentSessionId, botResponse]
    );

    res.json({
      success: true,
      sessionId: currentSessionId,
      reply: botResponse
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Lỗi máy chủ nội bộ." });
  }
}
