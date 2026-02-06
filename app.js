/**
 * Lớp đối tượng Sinh Viên
 * Đại diện cho một sinh viên với các thuộc tính và phương thức
 */
class SinhVien {
    /**
     * Constructor - Khởi tạo đối tượng sinh viên
     * @param {string} maSV - Mã sinh viên
     * @param {string} hoTen - Họ và tên sinh viên
     * @param {string} ngaySinh - Ngày sinh (YYYY-MM-DD)
     * @param {string} lopHoc - Lớp học
     * @param {number} diemGPA - Điểm GPA (0-4)
     */
    constructor(maSV, hoTen, ngaySinh, lopHoc, diemGPA) {
        this.maSV = maSV;
        this.hoTen = hoTen;
        this.ngaySinh = ngaySinh;
        this.lopHoc = lopHoc;
        this.diemGPA = parseFloat(diemGPA);
    }

    /**
     * Phương thức cập nhật thông tin sinh viên
     * @param {string} hoTen - Họ và tên mới
     * @param {string} ngaySinh - Ngày sinh mới
     * @param {string} lopHoc - Lớp học mới
     * @param {number} diemGPA - Điểm GPA mới
     */
    capNhatThongTin(hoTen, ngaySinh, lopHoc, diemGPA) {
        this.hoTen = hoTen;
        this.ngaySinh = ngaySinh;
        this.lopHoc = lopHoc;
        this.diemGPA = parseFloat(diemGPA);
    }

    /**
     * Phương thức lấy thông tin sinh viên dạng object
     * @returns {Object} Thông tin sinh viên đã format
     */
    getThongTin() {
        return {
            maSV: this.maSV,
            hoTen: this.hoTen,
            ngaySinh: this.ngaySinh,
            lopHoc: this.lopHoc,
            diemGPA: this.diemGPA.toFixed(2)
        };
    }

    /**
     * Phương thức hiển thị thông tin sinh viên (cho mục đích debug)
     * @returns {string} Chuỗi thông tin sinh viên
     */
    hienThiThongTin() {
        return `Mã SV: ${this.maSV}, Tên: ${this.hoTen}, Lớp: ${this.lopHoc}, GPA: ${this.diemGPA.toFixed(2)}`;
    }
}

/**
 * Lớp Quản Lý Sinh Viên
 * Quản lý danh sách sinh viên và các thao tác CRUD
 */
class QuanLySinhVien {
    /**
     * Constructor - Khởi tạo hệ thống quản lý
     */
    constructor() {
        this.danhSachSV = [];
        this.editingIndex = -1;
        this.loadFromLocalStorage();
    }

    /**
     * Thêm sinh viên mới vào danh sách
     * @param {SinhVien} sinhVien - Đối tượng sinh viên cần thêm
     * @returns {Object} Kết quả thao tác
     */
    themSinhVien(sinhVien) {
        // Kiểm tra mã sinh viên đã tồn tại chưa
        const existing = this.danhSachSV.find(sv => sv.maSV === sinhVien.maSV);
        if (existing) {
            return { 
                success: false, 
                message: 'Mã sinh viên đã tồn tại! Vui lòng nhập mã khác.' 
            };
        }
        
        this.danhSachSV.push(sinhVien);
        this.saveToLocalStorage();
        return { 
            success: true, 
            message: 'Thêm sinh viên thành công!' 
        };
    }

    /**
     * Cập nhật thông tin sinh viên
     * @param {number} index - Vị trí sinh viên trong mảng
     * @param {string} hoTen - Họ tên mới
     * @param {string} ngaySinh - Ngày sinh mới
     * @param {string} lopHoc - Lớp học mới
     * @param {number} diemGPA - GPA mới
     * @returns {Object} Kết quả thao tác
     */
    capNhatSinhVien(index, hoTen, ngaySinh, lopHoc, diemGPA) {
        if (index >= 0 && index < this.danhSachSV.length) {
            this.danhSachSV[index].capNhatThongTin(hoTen, ngaySinh, lopHoc, diemGPA);
            this.saveToLocalStorage();
            return { 
                success: true, 
                message: 'Cập nhật thông tin sinh viên thành công!' 
            };
        }
        return { 
            success: false, 
            message: 'Không tìm thấy sinh viên!' 
        };
    }

    /**
     * Xóa sinh viên khỏi danh sách
     * @param {number} index - Vị trí sinh viên cần xóa
     * @returns {Object} Kết quả thao tác
     */
    xoaSinhVien(index) {
        if (index >= 0 && index < this.danhSachSV.length) {
            const tenSV = this.danhSachSV[index].hoTen;
            this.danhSachSV.splice(index, 1);
            this.saveToLocalStorage();
            return { 
                success: true, 
                message: `Đã xóa sinh viên ${tenSV} thành công!` 
            };
        }
        return { 
            success: false, 
            message: 'Không tìm thấy sinh viên!' 
        };
    }

    /**
     * Lấy danh sách tất cả sinh viên
     * @returns {Array} Mảng các đối tượng sinh viên
     */
    getDanhSach() {
        return this.danhSachSV;
    }

    /**
     * Tìm kiếm sinh viên theo mã
     * @param {string} maSV - Mã sinh viên cần tìm
     * @returns {SinhVien|null} Đối tượng sinh viên hoặc null
     */
    timKiemTheoMa(maSV) {
        return this.danhSachSV.find(sv => sv.maSV === maSV) || null;
    }

    /**
     * Lọc sinh viên theo lớp
     * @param {string} lopHoc - Tên lớp cần lọc
     * @returns {Array} Mảng sinh viên trong lớp
     */
    locTheoLop(lopHoc) {
        return this.danhSachSV.filter(sv => sv.lopHoc === lopHoc);
    }

    /**
     * Tính điểm GPA trung bình của tất cả sinh viên
     * @returns {string} GPA trung bình (2 chữ số thập phân)
     */
    tinhGPATrungBinh() {
        if (this.danhSachSV.length === 0) return '0.00';
        
        const tongGPA = this.danhSachSV.reduce((sum, sv) => sum + sv.diemGPA, 0);
        return (tongGPA / this.danhSachSV.length).toFixed(2);
    }

    /**
     * Đếm số lượng sinh viên
     * @returns {number} Số lượng sinh viên
     */
    demSoLuong() {
        return this.danhSachSV.length;
    }

    /**
     * Sắp xếp sinh viên theo GPA (giảm dần)
     * @returns {Array} Mảng sinh viên đã sắp xếp
     */
    sapXepTheoGPA() {
        return [...this.danhSachSV].sort((a, b) => b.diemGPA - a.diemGPA);
    }

    /**
     * Lưu danh sách vào LocalStorage
     */
    saveToLocalStorage() {
        try {
            localStorage.setItem('danhSachSinhVien', JSON.stringify(this.danhSachSV));
        } catch (error) {
            console.error('Lỗi khi lưu dữ liệu:', error);
        }
    }

    /**
     * Tải danh sách từ LocalStorage
     */
    loadFromLocalStorage() {
        try {
            const data = localStorage.getItem('danhSachSinhVien');
            if (data) {
                const parsed = JSON.parse(data);
                this.danhSachSV = parsed.map(sv => 
                    new SinhVien(sv.maSV, sv.hoTen, sv.ngaySinh, sv.lopHoc, sv.diemGPA)
                );
            }
        } catch (error) {
            console.error('Lỗi khi tải dữ liệu:', error);
            this.danhSachSV = [];
        }
    }

    /**
     * Xóa toàn bộ dữ liệu
     */
    xoaTatCa() {
        this.danhSachSV = [];
        this.saveToLocalStorage();
    }
}

// ========================================
// KHỞI TẠO HỆ THỐNG
// ========================================

// Tạo instance của hệ thống quản lý
const quanLy = new QuanLySinhVien();

// Lấy các elements từ DOM
const form = document.getElementById('studentForm');
const tableBody = document.getElementById('studentTableBody');
const btnSubmit = document.getElementById('btnSubmit');
const btnCancel = document.getElementById('btnCancel');
const formTitle = document.getElementById('formTitle');

// ========================================
// CÁC HÀM TIỆN ÍCH
// ========================================

/**
 * Format ngày tháng từ YYYY-MM-DD sang DD/MM/YYYY
 * @param {string} dateString - Chuỗi ngày định dạng YYYY-MM-DD
 * @returns {string} Chuỗi ngày định dạng DD/MM/YYYY
 */
function formatDate(dateString) {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
}

/**
 * Validate form nhập liệu
 * @returns {boolean} True nếu form hợp lệ, False nếu có lỗi
 */
function validateForm() {
    let isValid = true;
    const fields = ['maSV', 'hoTen', 'ngaySinh', 'lopHoc', 'diemGPA'];
    
    fields.forEach(field => {
        const input = document.getElementById(field);
        const error = document.getElementById(field + 'Error');
        
        if (!input.value.trim()) {
            input.classList.add('error');
            error.style.display = 'block';
            isValid = false;
        } else {
            input.classList.remove('error');
            error.style.display = 'none';
        }
    });

    // Validate GPA đặc biệt
    const gpa = parseFloat(document.getElementById('diemGPA').value);
    if (isNaN(gpa) || gpa < 0 || gpa > 4) {
        document.getElementById('diemGPA').classList.add('error');
        document.getElementById('diemGPAError').style.display = 'block';
        isValid = false;
    }

    return isValid;
}

/**
 * Reset form về trạng thái ban đầu
 */
function resetForm() {
    form.reset();
    document.getElementById('maSV').disabled = false;
    quanLy.editingIndex = -1;
    formTitle.textContent = '📝 Thêm Sinh Viên Mới';
    btnSubmit.textContent = 'Thêm Sinh Viên';
    btnCancel.style.display = 'none';
    
    // Xóa các error hiển thị
    document.querySelectorAll('.error-message').forEach(error => {
        error.style.display = 'none';
    });
    document.querySelectorAll('input').forEach(input => {
        input.classList.remove('error');
    });
}

// ========================================
// CÁC HÀM HIỂN THỊ
// ========================================

/**
 * Hiển thị danh sách sinh viên lên bảng
 */
function hienThiDanhSach() {
    const danhSach = quanLy.getDanhSach();
    
    if (danhSach.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="empty-state">
                    <p style="font-size: 1.2em;">📚 Chưa có sinh viên nào</p>
                    <p>Vui lòng thêm sinh viên mới bằng form bên trên</p>
                </td>
            </tr>
        `;
    } else {
        tableBody.innerHTML = danhSach.map((sv, index) => {
            const info = sv.getThongTin();
            return `
                <tr>
                    <td>${index + 1}</td>
                    <td><strong>${info.maSV}</strong></td>
                    <td>${info.hoTen}</td>
                    <td>${formatDate(info.ngaySinh)}</td>
                    <td>${info.lopHoc}</td>
                    <td><strong>${info.diemGPA}</strong></td>
                    <td class="action-buttons">
                        <button class="btn-edit" onclick="suaSinhVien(${index})">✏️ Sửa</button>
                        <button class="btn-delete" onclick="xoaSinhVien(${index})">🗑️ Xóa</button>
                    </td>
                </tr>
            `;
        }).join('');
    }

    capNhatThongKe();
}

/**
 * Cập nhật thống kê (tổng số sinh viên và GPA trung bình)
 */
function capNhatThongKe() {
    document.getElementById('totalStudents').textContent = quanLy.demSoLuong();
    document.getElementById('avgGPA').textContent = quanLy.tinhGPATrungBinh();
}

// ========================================
// CÁC HÀM XỬ LÝ SỰ KIỆN
// ========================================

/**
 * Xử lý submit form (Thêm hoặc Cập nhật sinh viên)
 */
form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    if (!validateForm()) {
        return;
    }

    const maSV = document.getElementById('maSV').value.trim();
    const hoTen = document.getElementById('hoTen').value.trim();
    const ngaySinh = document.getElementById('ngaySinh').value;
    const lopHoc = document.getElementById('lopHoc').value.trim();
    const diemGPA = document.getElementById('diemGPA').value;

    if (quanLy.editingIndex === -1) {
        // Chế độ thêm mới
        const sinhVien = new SinhVien(maSV, hoTen, ngaySinh, lopHoc, diemGPA);
        const result = quanLy.themSinhVien(sinhVien);
        
        if (result.success) {
            alert('✅ ' + result.message);
            resetForm();
            hienThiDanhSach();
        } else {
            alert('❌ ' + result.message);
        }
    } else {
        // Chế độ cập nhật
        const result = quanLy.capNhatSinhVien(
            quanLy.editingIndex, 
            hoTen, 
            ngaySinh, 
            lopHoc, 
            diemGPA
        );
        
        if (result.success) {
            alert('✅ ' + result.message);
            resetForm();
            hienThiDanhSach();
        } else {
            alert('❌ ' + result.message);
        }
    }
});

/**
 * Sửa thông tin sinh viên
 * @param {number} index - Vị trí sinh viên trong danh sách
 */
function suaSinhVien(index) {
    const sv = quanLy.getDanhSach()[index];
    const info = sv.getThongTin();
    
    // Điền thông tin vào form
    document.getElementById('maSV').value = info.maSV;
    document.getElementById('maSV').disabled = true; // Không cho sửa mã SV
    document.getElementById('hoTen').value = info.hoTen;
    document.getElementById('ngaySinh').value = info.ngaySinh;
    document.getElementById('lopHoc').value = info.lopHoc;
    document.getElementById('diemGPA').value = info.diemGPA;
    
    // Chuyển sang chế độ chỉnh sửa
    quanLy.editingIndex = index;
    formTitle.textContent = '✏️ Cập Nhật Thông Tin Sinh Viên';
    btnSubmit.textContent = 'Cập Nhật';
    btnCancel.style.display = 'inline-block';
    
    // Scroll lên form
    document.querySelector('.form-section').scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
    });
}

/**
 * Xóa sinh viên
 * @param {number} index - Vị trí sinh viên cần xóa
 */
function xoaSinhVien(index) {
    const sv = quanLy.getDanhSach()[index];
    const confirmMsg = `Bạn có chắc chắn muốn xóa sinh viên:\n\n` +
                      `Mã SV: ${sv.maSV}\n` +
                      `Tên: ${sv.hoTen}\n` +
                      `Lớp: ${sv.lopHoc}?`;
    
    if (confirm(confirmMsg)) {
        const result = quanLy.xoaSinhVien(index);
        alert(result.success ? '✅ ' + result.message : '❌ ' + result.message);
        hienThiDanhSach();
    }
}

/**
 * Hủy chế độ chỉnh sửa
 */
btnCancel.addEventListener('click', function() {
    if (confirm('Bạn có chắc muốn hủy bỏ các thay đổi?')) {
        resetForm();
    }
});

/**
 * Xóa error khi người dùng nhập liệu
 */
document.querySelectorAll('input').forEach(input => {
    input.addEventListener('input', function() {
        this.classList.remove('error');
        const error = document.getElementById(this.id + 'Error');
        if (error) {
            error.style.display = 'none';
        }
    });
});

// ========================================
// KHỞI TẠO TRANG
// ========================================

// Hiển thị danh sách khi trang load
document.addEventListener('DOMContentLoaded', function() {
    hienThiDanhSach();
    console.log('✅ Hệ thống quản lý sinh viên đã sẵn sàng!');
    console.log(`📊 Tổng số sinh viên: ${quanLy.demSoLuong()}`);
});
