import axios from "axios"
import type { User } from "../../types/user.type"
import { message } from "antd"
import { ApiUtil } from "../../utils/api.util"

export interface UserSignInDTO {
    emailOrUserName: string
    password: string
}

export interface UserFindAllDTO {
    _page?: number,
    _per_page?: number,
    userName?: string,
    role?: string
}

export const UserApi = {
    signIn: async (data: UserSignInDTO): Promise<{
        message: string
        data: any
    }> => {
        let userData = await axios.get(`${import.meta.env.VITE_SV_HOST}/users?email=${data.emailOrUserName}`)
        if (userData.data.length == 0) {
            userData = await axios.get(`${import.meta.env.VITE_SV_HOST}/users?userName=${data.emailOrUserName}`)
        }
        if (userData.data.length == 0) {
            throw ({
                message: "Không tìm thấy người dùng tương ứng, bạn vui lòng kiểm tra lại!",
                data: null
            });
        } else {
            if (userData.data[0].password != data.password) {
                throw ({
                    message: "Mật khẩu không chính xác!",
                    data: null
                })
            }
            return {
                message: "Đăng nhập thành công!",
                data: userData.data[0] as User
            }
        }
    },
    signUp: async (data: User) => {
        let userNameExistedRes = await axios.get(`${import.meta.env.VITE_SV_HOST}/users?userName=${data.userName}`)
        if (userNameExistedRes.data.length > 0) {
            throw ({
                mes: "Tên đăng nhập đã tồn tại"
            })
        }
        let emailExistedRes = await axios.get(`${import.meta.env.VITE_SV_HOST}/users?email=${data.email}`)
        if (emailExistedRes.data.length > 0) {
            throw ({
                mes: "Email đã tồn tại"
            })
        }
        let newUserRes = await axios.post(`${import.meta.env.VITE_SV_HOST}/users`, data)
        return newUserRes.data
    },
    findByUserName: async (userName: string) => {
        let userData = await axios.get(`${import.meta.env.VITE_SV_HOST}/users?userName=${userName}`)

        if (userData.data.length > 0) {
            return {
                message: "Tìm thấy 1 người dùng",
                data: userData.data[0]
            }
        } else {
            throw ({
                message: "Không tìm thấy người dùng nào",
                data: null
            })
        }
    },
    findByEmail: async (email: string) => {
        let userData = await axios.get(`${import.meta.env.VITE_SV_HOST}/users?email=${email}`)

        if (userData.data.length > 0) {
            return {
                message: "Tìm thấy 1 người dùng",
                data: userData.data[0]
            }
        } else {
            throw ({
                message: "Không tìm thấy người dùng nào",
                data: null
            })
        }
    },
    findById: async (id: string) => {
        let userData = await axios.get(`${import.meta.env.VITE_SV_HOST}/users/${id}`)

        if (userData.data) {
            return {
                message: "Tìm thấy 1 người dùng",
                data: userData.data
            }
        } else {
            throw ({
                message: "Không tìm thấy người dùng nào",
                data: null
            })
        }
    },
    findAll: async (query?: UserFindAllDTO) => {
        let result = await axios.get(`${import.meta.env.VITE_SV_HOST}/users?` + ApiUtil.writeQuery(query))
        return result.data
    }
}