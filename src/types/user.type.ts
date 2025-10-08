export enum UserRole {
    USER = "USER", /* người dùng bình thường, khách hàng, cần người dùng tự đăng ký */
    MASTER = "MASTER", /* người quản trị cao nhất hệ thống, tạo mặc định */
    ADMIN  = "ADMIN" /* quản trị hệ thống do master tạo ra */
}

export enum UserStatus {
    ACTIVE = "ACTIVE", /* dùng bình thường */
    INACTIVE = "INACTIVE", /* tạm khóa bởi người dùng */
    BAN = "BAN" /* khóa bởi quản trị viên */
}

/* Lưu trữ dữ liệu của người dùng và quản trị hệ thống */
export interface User {
    id: string /* id định danh duy nhất cho 1 user */
    userName: string /* tên đăng nhập */
    password: string /* mật khẩu đăng nhập */
    role: UserRole  /* vai trò của người trên hệ thống */
    displayName: string /* tên hiển thị của người dùng trên hệ thống */
    email: string /* email của người dùng, để gửi thông báo, khôi phục tài khoản,.... */
    phoneNumber: string /* số điện thoại liên lạc, gửi thông báo, khôi phục tài khoản,... */
    status: UserStatus /* trạng thái tài khoản */
    banReason?: string /* lý do bị khóa nếu có */
}