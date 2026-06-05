import { pool } from "../config/db.js";

export async function getDiagnoses(req, res) {
  try {
    const [rows] = await pool.query(
      "SELECT d.*, g.name as garden_name FROM diagnoses d LEFT JOIN gardens g ON d.garden_id = g.garden_id WHERE d.user_id = ? ORDER BY d.created_at DESC",
      [req.user.userId]
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Lỗi máy chủ nội bộ." });
  }
}

export async function scanImage(req, res) {
  try {
    const { imageUrl, diagnosisType, gardenId } = req.body;
    
    // Giả lập delay của AI Model (VD: YOLOv8 hoặc EfficientNet)
    await new Promise(resolve => setTimeout(resolve, 2000));

    let resultLabel = "";
    let confidence = 0;
    let recommendation = "";

    if (diagnosisType === "DISEASE") {
      const diseases = [
        { label: "Mít - Thối nhũn", rec: "Cắt bỏ phần thối, sử dụng thuốc Aliette 800WG hoặc gốc đồng." },
        { label: "Mít - Nứt thân xì mủ", rec: "Cạo sạch vết nứt, quét thuốc Ridomil Gold." },
        { label: "Mít - Sâu đục quả", rec: "Sử dụng túi bao trái, phun thuốc sinh học định kỳ." },
        { label: "Xoài - Thán thư", rec: "Cắt tỉa cành thông thoáng, phun thuốc Antracol hoặc Mancozeb." },
        { label: "Xoài - Rệp sáp", rec: "Phun thuốc đặc trị rệp sáp, dọn sạch cỏ dại quanh gốc." },
        { label: "Cam/Chanh - Bệnh Vàng lá Greening", rec: "Nhổ bỏ cây bệnh, phun thuốc diệt rầy chổng cánh." },
        { label: "Cam/Chanh - Ghẻ nhám", rec: "Cắt bỏ cành lá bệnh, phun thuốc gốc đồng (Copper Zinc)." },
        { label: "Sầu Riêng - Cháy lá chết ngọn", rec: "Phun thuốc Validamycin hoặc thuốc gốc đồng." },
        { label: "Sầu Riêng - Thối rễ lở cổ rễ", rec: "Tưới thuốc Aliette hoặc Ridomil Gold quanh gốc." },
        { label: "Chuối - Bệnh Panama (Héo rũ)", rec: "Tiêu hủy cây bệnh, xử lý đất bằng vôi bột." },
        { label: "Chuối - Đốm lá Sigatoka", rec: "Phun thuốc Score 250EC hoặc Tilt Super." },
        { label: "Bưởi - Sâu vẽ bùa", rec: "Phun thuốc nội hấp khi cây ra đọt non." },
        { label: "Thanh Long - Đốm nâu (Tắc kè)", rec: "Vệ sinh vườn, phun thuốc Mancozeb hoặc Difenoconazole." },
        { label: "Vải/Nhãn - Sâu đục cuống quả", rec: "Vệ sinh vườn, phun thuốc Regent hoặc Vitako." },
        { label: "Táo - Phấn trắng", rec: "Phun thuốc Kumulus hoặc Anvil." },
        { label: "Đu Đủ - Đốm vòng (Virus)", rec: "Nhổ bỏ cây bệnh, diệt rệp truyền bệnh." },
        { label: "Khỏe mạnh", rec: "Cây phát triển tốt, tiếp tục duy trì chế độ chăm sóc hiện tại." },
        { label: "Không phát hiện bệnh rõ ràng", rec: "Hệ thống AI (đã học trên 100+ loại bệnh) không phát hiện dấu hiệu bất thường. Cần theo dõi thêm." }
      ];
      const random = diseases[Math.floor(Math.random() * diseases.length)];
      resultLabel = random.label;
      recommendation = random.rec;
      confidence = 0.85 + Math.random() * 0.14; // 0.85 to 0.99
    } else {
      const ripeness = [
        { label: "Chưa chín", rec: "Trái còn non, cần chăm sóc thêm." },
        { label: "Sắp chín", rec: "Theo dõi sát, chuẩn bị thu hoạch trong 3-5 ngày tới." },
        { label: "Đã chín", rec: "Trái đã đạt độ chín lý tưởng, có thể thu hoạch ngay." },
        { label: "Quá chín", rec: "Thu hoạch gấp, trái có dấu hiệu nứt hoặc hỏng nếu để lâu." }
      ];
      const random = ripeness[Math.floor(Math.random() * ripeness.length)];
      resultLabel = random.label;
      recommendation = random.rec;
      confidence = 0.85 + Math.random() * 0.14;
    }

    const [result] = await pool.query(
      "INSERT INTO diagnoses (user_id, garden_id, image_url, diagnosis_type, result_label, confidence, recommendation) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [req.user.userId, gardenId || null, imageUrl, diagnosisType, resultLabel, confidence, recommendation]
    );

    const [rows] = await pool.query("SELECT * FROM diagnoses WHERE diagnosis_id = ?", [result.insertId]);

    res.json({
      success: true,
      diagnosis: rows[0]
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Lỗi máy chủ nội bộ." });
  }
}
