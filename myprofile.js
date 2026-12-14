// 1. ฟังก์ชันเพิ่มคอลัมน์ใหม่เข้าไปในตารางด้วย JavaScript DOM
function addNewColumns() {
    // --- ตารางที่ 1: เพิ่มคอลัมน์ "ระดับความชอบ" ---
    const foodTable = document.getElementById("foodTable");
    const foodDetails = ["ระดับความชอบ", "⭐⭐⭐⭐⭐ (ชอบมากที่สุด)", "⭐⭐⭐⭐ (ชอบมาก)", "⭐⭐⭐⭐⭐ (แซ่บสุดๆ)"];
    
    for (let i = 0; i < foodTable.rows.length; i++) {
        let cell = document.createElement(i === 0 ? "th" : "td");
        cell.innerText = foodDetails[i];
        foodTable.rows[i].appendChild(cell);
    }

    // --- ตารางที่ 2: เพิ่มคอลัมน์ "สถานะปัจจุบัน" ---
    const goalTable = document.getElementById("goalTable");
    const goalDetails = ["สถานะปัจจุบัน", "กำลังศึกษาอยู่ (ปี 3)", "วางแผนและเตรียมตัว", "เก็บเงินรอเดินทาง"];

    for (let i = 0; i < goalTable.rows.length; i++) {
        let cell = document.createElement(i === 0 ? "th" : "td");
        cell.innerText = goalDetails[i];
        goalTable.rows[i].appendChild(cell);
    }

    // ปิดปุ่มหลังจากกดเพิ่มคอลัมน์แล้ว
    const btn = document.getElementById("addColBtn");
    btn.disabled = true;
    btn.innerText = "✓ เพิ่มคอลัมน์เรียบร้อยแล้ว";
}

// 2. ฟังก์ชันเปลี่ยนธีมสีทั้งหน้าเว็บแบบสมูทด้วย CSS Variables
function changeTheme(theme) {
    const root = document.documentElement;

    if (theme === 'pink') {
        root.style.setProperty('--bg-page', '#fff0f5');
        root.style.setProperty('--primary-color', '#d63384');
        root.style.setProperty('--accent-color', '#ff6b9d');
        root.style.setProperty('--soft-bg', '#ffe3ec');
        root.style.setProperty('--border-color', '#ff8fab');
    } else if (theme === 'blue') {
        root.style.setProperty('--bg-page', '#eef7ff');
        root.style.setProperty('--primary-color', '#0066cc');
        root.style.setProperty('--accent-color', '#4da6ff');
        root.style.setProperty('--soft-bg', '#d9ecff');
        root.style.setProperty('--border-color', '#80bfff');
    } else if (theme === 'mint') {
        root.style.setProperty('--bg-page', '#eefbf5');
        root.style.setProperty('--primary-color', '#15805b');
        root.style.setProperty('--accent-color', '#34c38f');
        root.style.setProperty('--soft-bg', '#d6f5e8');
        root.style.setProperty('--border-color', '#7ae0b8');
    }
}

// 3. แสดงวันและเวลาปัจจุบันที่เข้าชมเว็บไซต์อัตโนมัติ
window.onload = function() {
    const now = new Date();
    document.getElementById("visitTime").innerText = "🕒 เข้าชมเว็บไซต์เมื่อ: " + now.toLocaleString('th-TH');
};