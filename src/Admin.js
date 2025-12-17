import { Layout, Menu } from 'antd';
import { UserOutlined, QuestionCircleOutlined, SettingOutlined } from '@ant-design/icons';
import React, { useState } from 'react';
import SearchBar from './SearchBar';
import UserTable from './UserTable';
import SearchQuestion from './SearchQuestion';
import QuestionTable from './QuestionTable';

const { Header, Sider, Content, Footer } = Layout;

const Admin = () => {
  const [selectedKey, setSelectedKey] = useState('1');

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#eef1f6',
        padding: '0 24px'
      }}>
        <h1 style={{ fontSize: '40px', margin: 0, color: '#000' }}>Quiz后台管理</h1>
      </Header>
      <Layout>
        <Sider width={200} style={{ backgroundColor: '#fff' }}>
          <Menu
            mode="inline"
            defaultSelectedKeys={['1']}
            defaultOpenKeys={['sub1']}
            onClick={({ key }) => setSelectedKey(key)}
            style={{ height: '100%', borderRight: '1px solid #dcdfe6' }}
            items={[
              {
                key: 'sub1',
                icon: <SettingOutlined />,
                label: '系统信息管理',
                children: [
                  { key: '1', icon: <UserOutlined />, label: '用户管理' },
                  { key: '2', icon: <QuestionCircleOutlined />, label: '题目管理' }
                ]
              }
            ]}
          />
        </Sider>
        <Content style={{ padding: '24px', minHeight: 280, backgroundColor: '#fff' }}>
          {selectedKey === '1' && (
            <>
              <SearchBar />
              <UserTable />
            </>
          )}
          {selectedKey === '2' && (
            <>
              <SearchQuestion />
              <QuestionTable />
            </>
          )}
        </Content>
      </Layout>
      <Footer style={{ textAlign: 'center' }}>
        Quiz管理系统 ©2025 Created by tfzhang
      </Footer>
    </Layout>
  );
};

export default Admin;
