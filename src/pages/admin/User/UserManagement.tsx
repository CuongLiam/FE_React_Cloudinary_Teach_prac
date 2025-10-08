import React, { useEffect, useState } from 'react'
import { Apis } from '../../../apis'
import { UserRole, type User } from '../../../types/user.type'
import { Pagination, Table } from 'antd'
import Search, { type SearchProps } from 'antd/es/input/Search'
import type { UserFindAllDTO } from '../../../apis/core/user.api'


interface PaginnationType {
    fist: number,
    items: number,
    last: number,
    next: number,
    pages: number,
    prev: number
}
interface UserFetchResDTO extends PaginnationType {
    data: User[]
}

export default function UserManagement() {
    const params = new URLSearchParams(location.search);

    const maxItem = 1;
    const [curPage, setCurPage] = useState(+params.get('curPage') || 1)
    const [userList, setUserList] = useState<User[]>([])
    const [pagination, setPagination] = useState<PaginnationType | null>(null)
    const [search, setSearch] = useState("")
    const [role, setRole] = useState("")

    const queryParams = new URLSearchParams();
    queryParams.set('curPage', String(1))
    
    useEffect(() => {
        fetchUserList()
        const queryParams = new URLSearchParams();
        if (curPage) {
            queryParams.set('curPage', String(curPage))
        }
    }, [curPage, search, role])

    useEffect(() => {
        fetchUserList()
    }, [])

    /* Antd Table */
    const columns = [
        {
            title: 'Mã Người Dùng',
            dataIndex: 'id',
            key: 'id',
        },
        {
            title: 'Tên đăng nhập',
            dataIndex: 'userName',
            key: 'userName',
        },
        {
            title: 'Vai Trò',
            dataIndex: 'role',
            key: 'role',
        },
        {
            title: 'Tên Hiển Thị',
            dataIndex: 'displayName',
            key: 'displayName',
        },
        {
            title: 'Email',
            dataIndex: 'email',
            key: 'email',
        },
        {
            title: 'Số điện thoại',
            dataIndex: 'phoneNumber',
            key: 'phoneNumber',
        },
        {
            title: 'Trạng thái',
            key: 'status',
        }
    ];


    /* search */
    const onSearch: SearchProps['onSearch'] = (value, _e, info) => {
        setSearch(value)
    };

    async function fetchUserList() {
        try {
            let query: UserFindAllDTO = {
                _page: curPage,
                _per_page: maxItem,
            }

            if (search) {
                query.userName = search
            }

            if (role) {
                query.role = role
            }

            let userRes = await Apis.user.findAll(query) as UserFetchResDTO
            setUserList(userRes.data)
            setPagination(userRes)
        } catch (err) {

        }
    }
    return (
        <div>
            <h1>Quản Lý Người Dùng</h1>
            <Search placeholder="input search text" onSearch={onSearch} enterButton />
            <select onChange={(e) => {
                setRole(e.target.value)
            }}>
                <option value={""}>Chọn role</option>
                {
                    Object.entries(UserRole).map(item => {
                        return (
                            <option value={item[0]}>{item[1]}</option>
                        )
                    })
                }
            </select>
            <Table
                dataSource={userList}
                columns={columns}
                pagination={{
                    pageSize: maxItem,
                    total: pagination?.pages || 0,
                    onChange: (curPage, maxItem) => {
                        console.log("curPage", curPage, "maxItem", maxItem)
                        setCurPage(curPage)
                    }
                }}

            />
        </div>
    )
}
