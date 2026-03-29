import React, { useEffect, useState } from 'react';
import { Layout, Menu, Avatar, Dropdown, message } from 'antd';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { 
  DashboardOutlined, 
  UserOutlined, 
  LogoutOutlined 
} from '@ant-design/icons';
import type { MenuProps } from 'antd';
import api from '../api/axiosInstance';
import { useAuthStore } from '../stores/authStore';

const { Header, Sider, Content } = Layout;

interface MenuItem {
  id: string;
  name: string;
  path: string;
  icon?: string;
  children?: MenuItem[];
}

const MainLayout: React.FC = () => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [collapsed, setCollapsed] = useState(false);
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  // 获取动态菜单
  useEffect(() => {
    const fetchMenus = async () => {
      try {
        const res = await api.get('/modules');
        setMenuItems(res.data.data || []);
      } catch (error) {
        console.error('获取菜单失败', error);
      }
    };
    fetchMenus();
  }, []);

  const handleMenuClick = ({ key }: { key: string }) => {
    const findMenu = (items: MenuItem[]): MenuItem | undefined => {
      for (const item of items) {
        if (item.path === key) return item;
        if (item.children) {
          const found = findMenu(item.children);
          if (found) return found;
        }
      }
    };
    const menu = findMenu(menuItems);
    if (menu) navigate(menu.path);
  };

  const items: MenuProps['items'] = [
    {
      key: 'logout',
      label: '退出登录',
      icon: <LogoutOutlined />,
      onClick: () => {
        logout();
        navigate('/login');
        message.success('已退出登录');
      },
    },
  ];

  // 临时菜单映射（图标）
  const iconMap: Record<string, React.ReactNode> = {
    DashboardOutlined: <DashboardOutlined />,
    UserOutlined: <UserOutlined />,
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider collapsible collapsed={collapsed} onCollapse={setCollapsed}>
        <div style={{ height: 64, margin: 16, background: 'rgba(255,255,255,0.2)', borderRadius: 8 }} />
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          onClick={handleMenuClick}
          items={menuItems.map(item => ({
            key: item.path,
            icon: iconMap[item.icon || ''] || <DashboardOutlined />,
            label: item.name,
          }))}
        />
      </Sider>

      <Layout>
        <Header style={{ padding: '0 16px', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2>后台管理系统基座</h2>
          <Dropdown menu={{ items }} placement="bottomRight">
            <div style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Avatar src={user?.avatar} />
              <span>{user?.nickname || user?.username}</span>
            </div>
          </Dropdown>
        </Header>

        <Content style={{ margin: '16px', padding: 24, background: '#fff', minHeight: 280 }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;