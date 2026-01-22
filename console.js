// ===== Khởi tạo biến thống kê =====
let tongPhanHoi = 0;

let khieuNaiNghiemTrong = 0; // mức 3
let khieuNaiTrungBinh = 0;  // mức 2
let khieuNaiNhe = 0;        // mức 1

let deXuatCaiThien = 0;
let phanHoiTichCuc = 0;

// ===== Chương trình chạy suốt ca =====
while (true) {
    let tiepTuc = prompt(
        "Có khiếu nại/phản hồi mới từ bạn đọc không? (có/không)"
    ).toLowerCase();

    if (tiepTuc === "không") {
        break; // kết thúc ca
    }

    if (tiepTuc !== "có") {
        alert("Vui lòng nhập 'có' hoặc 'không'");
        continue;
    }

    // ===== Nhập thông tin =====
    let tenBanDoc;
    do {
        tenBanDoc = prompt("Nhập tên bạn đọc (không được để trống):");
    } while (!tenBanDoc || tenBanDoc.trim() === "");

    let maThe = prompt("Nhập mã thẻ bạn đọc (có thể để trống):");

    let loaiPhanHoi;
    do {
        loaiPhanHoi = Number(
            prompt(
                "Loại phản hồi (nhập số):\n1 = Phàn nàn / Khiếu nại\n2 = Đề xuất cải thiện\n3 = Phản hồi tích cực"
            )
        );
    } while (![1, 2, 3].includes(loaiPhanHoi));

    let mucDo;
    if (loaiPhanHoi === 1) {
        do {
            mucDo = Number(
                prompt(
                    "Mức độ nghiêm trọng:\n1 = Nhẹ\n2 = Trung bình\n3 = Nghiêm trọng"
                )
            );
        } while (![1, 2, 3].includes(mucDo));
    }

    let noiDung = prompt("Nhập nội dung ngắn gọn (tham khảo):");

    // ===== Phân loại & xử lý =====
    tongPhanHoi++;

    if (loaiPhanHoi === 1 && mucDo === 3) {
        khieuNaiNghiemTrong++;
        console.log("→ Chuyển ngay lãnh đạo - Khiếu nại nghiêm trọng");
    } 
    else if (loaiPhanHoi === 1 && mucDo === 2) {
        khieuNaiTrungBinh++;
        console.log("→ Ghi nhận, sẽ xử lý trong ngày - Khiếu nại trung bình");
    } 
    else if (loaiPhanHoi === 1 && mucDo === 1) {
        khieuNaiNhe++;
        console.log("→ Xử lý ngay tại quầy - Khiếu nại nhẹ");
    } 
    else if (loaiPhanHoi === 2) {
        deXuatCaiThien++;
        console.log("→ Cảm ơn! Đề xuất đã được ghi nhận");
    } 
    else if (loaiPhanHoi === 3) {
        phanHoiTichCuc++;
        console.log("→ Cảm ơn bạn đã phản hồi tích cực!");
    }
}

// ===== Báo cáo cuối ca =====
console.log("===== BÁO CÁO TỔNG HỢP CUỐI CA =====");
console.log("Tổng số phản hồi/khiếu nại:", tongPhanHoi);
console.log("Số khiếu nại nghiêm trọng (mức 3):", khieuNaiNghiemTrong);
console.log("Số khiếu nại trung bình (mức 2):", khieuNaiTrungBinh);
console.log("Số khiếu nại nhẹ (mức 1):", khieuNaiNhe);
console.log("Số đề xuất cải thiện:", deXuatCaiThien);
console.log("Số phản hồi tích cực:", phanHoiTichCuc);
