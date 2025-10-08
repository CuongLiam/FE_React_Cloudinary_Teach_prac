import { UploadOutlined, UserOutlined, VideoCameraOutlined } from '@ant-design/icons'
import { Menu } from 'antd'
import Sider from 'antd/es/layout/Sider'
import type { ItemType, MenuItemType } from 'antd/es/menu/interface'
import { useNavigate } from 'react-router'

export default function Slider({ collapsed }: { collapsed: boolean }) {

  const navigate = useNavigate()

  let menuItem: ItemType<MenuItemType>[] = [
    {
      key: 'user',
      icon: <UserOutlined />,
      label: "Quản lý người dùng",
    }
  ]

  return (
    <Sider style={{
      height: "100vh"
    }} trigger={null} collapsible collapsed={collapsed}>
      <div className="demo-logo-vertical" />
      <Menu
        theme="dark"
        mode="inline"
        defaultSelectedKeys={['1']}
        items={menuItem}
        onClick={(e) => {
          navigate(e.key)
        }}
      />
    </Sider>
  )
}
