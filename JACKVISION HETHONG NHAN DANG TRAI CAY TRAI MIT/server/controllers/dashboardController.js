import { pool } from "../config/db.js";

export async function getDashboardStats(req, res) {
  try {
    const [[{ total_gardens }]] = await pool.query("SELECT COUNT(*) as total_gardens FROM gardens WHERE user_id = ?", [req.user.userId]);
    const [[{ total_diagnoses }]] = await pool.query("SELECT COUNT(*) as total_diagnoses FROM diagnoses WHERE user_id = ?", [req.user.userId]);
    const [[{ total_diseases }]] = await pool.query("SELECT COUNT(*) as total_diseases FROM diagnoses WHERE user_id = ? AND diagnosis_type = 'DISEASE'", [req.user.userId]);

    res.json({
      totalGardens: total_gardens,
      totalDiagnoses: total_diagnoses,
      totalDiseases: total_diseases,
      healthScore: 85 // Mock
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Lỗi máy chủ nội bộ." });
  }
}
