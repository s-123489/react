import React, { useState } from 'react';
import { Form, Input, Button, message, Layout } from 'antd';
import { useNavigate } from 'react-router-dom';
import axios from './api/axios';

const { Header } = Layout;

const Login = ({ onLogin }) => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleFinish = async (values) => {
    setLoading(true);

    try {
      const response = await axios.post('/login', {
        username: values.username,
        password: values.password
      });
      const result = response.data;

      if (result.code === '1') {
        localStorage.setItem('token', result.data);
        message.success('登录成功');
        onLogin();
        navigate('/Admin', { replace: true });
      } else {
        message.error(result.msg || '登录失败');
      }
    } catch (error) {
      console.error('登录错误:', error);
      message.error('网络错误或服务器异常');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <Header style={{
        fontSize: '40px',
        backgroundColor: 'rgb(238, 241, 246)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        color: '#000'
      }}>
        Quiz后台管理系统登录
      </Header>
      <div style={{ maxWidth: 400, margin: '50px auto' }}>
        <Form onFinish={handleFinish} labelCol={{ span: 6 }} wrapperCol={{ span: 18 }}>
          <Form.Item
            name="username"
            label="用户名"
            rules={[{ required: true, message: '请输入用户名' }]}
          >
            <Input placeholder="请输入用户名" />
          </Form.Item>
          <Form.Item
            name="password"
            label="密码"
            rules={[{ required: true, message: '请输入密码' }]}
          >
            <Input.Password placeholder="请输入密码" />
          </Form.Item>
          <Form.Item wrapperCol={{ offset: 6, span: 18 }}>
            <Button type="primary" htmlType="submit" loading={loading}>
              登录
            </Button>
          </Form.Item>
        </Form>
      </div>
    </Layout>
  );
};

export default Login;
