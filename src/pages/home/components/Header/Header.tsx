import React, { useState } from 'react'
import { UserRole, type User } from '../../../../types/user.type'
import './header.scss'
import { useNavigate } from 'react-router'
import logo from '../../../../assets/img/logo.png'
import Search from 'antd/es/input/Search'
import { useSelector } from 'react-redux'
import type { StoreType } from '../../../../stores'
export default function Header() {
    const navigate = useNavigate()
    const menu = [
        {
            iconClass: "fa-solid fa-headphones",
            text: ["Hotline", "1900.5301"],
            path: "/hotline"
        },
        {
            iconClass: "fa-solid fa-location-dot",
            text: ["Hệ thống", "Showroom"],
            path: "/about"
        },
        {
            iconClass: "fa-solid fa-clipboard",
            text: ["Tra cứu", "Đơn hàng"],
            path: "/order-history"
        }
    ]
    const userStore = useSelector((store: StoreType) => {
        return store.user
    })
    return (
        <header>
            <div className='content'>
                <img onClick={() => {
                    navigate("/")
                }} src={logo} />
                <i className="fa-solid fa-bars menu-btn"></i>
                <Search placeholder="input search text" style={{ width: 200 }} />
                <div className='media_box'>
                    {
                        menu.map((item) => {
                            return (
                                <div onClick={() => {
                                    navigate(item.path)
                                }} className='item'>
                                    <i className={item.iconClass}></i>
                                    <div className='text_box'>
                                        <p>{item.text[0]}</p>
                                        <p>{item.text[1]}</p>
                                    </div>
                                </div>
                            )
                        })
                    }
                    <div className='item'>
                        <i className="fa-solid fa-cart-shopping"></i>
                        <p className='cart_count'>0</p>
                        <div className='text_box'>
                            <p>Giỏ</p>
                            <p>Hàng</p>
                        </div>
                    </div>
                </div>
                <div className='user_box'>
                    {
                        userStore.data ? (
                            <div className='login'>
                                {userStore.data.displayName}
                                {(userStore.data.role == UserRole.ADMIN || userStore.data.role == UserRole.MASTER) && <i onClick={() => {
                                    window.location.href = "/admin"
                                }} className="fa-solid fa-lock"></i>}
                                <i onClick={() => {
                                    window.localStorage.removeItem("userLogin")
                                    window.location.href = "/auth"
                                }} className="cursor-pointer fa-solid fa-right-from-bracket"></i>
                            </div>
                        ) : (
                            <div className='unlogin'>
                                <div className='unlogin-content'>
                                    <i className="fa-solid fa-user"></i>
                                    <div onClick={() => {
                                        navigate("/auth")
                                    }} className='text_box'>
                                        <p>Đăng</p>
                                        <p>Nhập</p>
                                    </div>
                                </div>
                            </div>
                        )
                    }


                </div>
            </div>
        </header>
    )
}