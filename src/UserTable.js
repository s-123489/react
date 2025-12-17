import { Space, Table, Button, Modal, message, Form, Input } from 'antd';
import React, { useState } from 'react';

const formItemLayout = {
  labelCol: { xs: { span: 24 }, sm: { span: 8 } },
  wrapperCol: { xs: { span: 24 }, sm: { span: 16 } },
};

// 虚拟数据
const initialData = [
  {
    key: '1',
    id: 1,
    userName: 'Li Ming',
    updateTime: '2025-02-15',
  },
  {
    key: '2',
    id: 2,
    userName: 'Zhang Wei',
    updateTime: '2025-02-18',
  },
  {
    key: '3',
    id: 3,
    userName: 'Sarah Connor',
    updateTime: '2025-02-20',
  },
  {
    key: '4',
    id: 4,
    userName: 'Wang Fang',
    updateTime: '2025-02-22',
  },
  {
    key: '5',
    id: 5,
    userName: 'Michael Jackson',
    updateTime: '2025-02-25',
  },
];

const UserTable = () => {
  const [data, setData] = useState(initialData);
  const [editDialogVisible, setEditDialogVisible] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(5);
  const [form] = Form.useForm();

  const columns = [
    {
      title: '序号',
      dataIndex: 'id',
      key: 'id',
      width: 80,
    },
    {
      title: '用户名',
      dataIndex: 'userName',
      key: 'userName',
      width: 200,
      render: (text) => <a style={{ color: '#1890ff' }}>{text}</a>,
    },
    {
      title: '日期',
      dataIndex: 'updateTime',
      key: 'updateTime',
      width: 200,
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Space size="small">
          <Button size="small" type="primary" onClick={() => handleEdit(record)}>
            编辑
          </Button>
          <Button size="small" danger onClick={() => handleDelete(record)}>
            删除
          </Button>
        </Space>
      ),
    },
  ];

  const handleEdit = (record) => {
    setCurrentUser(record);
    form.setFieldsValue({
      name: record.userName,
      password: '',
      confirmpassword: '',
    });
    setEditDialogVisible(true);
  };

  const handleEditSubmit = () => {
    form.validateFields()
      .then((values) => {
        console.log('编辑用户:', values);
        message.success('更新用户成功!');
        setEditDialogVisible(false);
        form.resetFields();
      })
      .catch((error) => {
        console.log('表单验证失败:', error);
      });
  };

  const handleEditCancel = () => {
    setEditDialogVisible(false);
    form.resetFields();
  };

  const handleDelete = (record) => {
    Modal.confirm({
      title: '提示',
      content: '此操作将永久删除该用户, 是否继续?',
      okText: '确定',
      cancelText: '取消',
      type: 'warning',
      onOk: () => {
        console.log('删除用户:', record.id);
        message.success('删除成功!');
        setData(data.filter(item => item.id !== record.id));
      },
      onCancel: () => {
        message.info('已取消删除');
      },
    });
  };

  return (
    <>
      <Table
        columns={columns}
        dataSource={data}
        pagination={{
          current: currentPage,
          pageSize: pageSize,
          total: 100,
          showSizeChanger: false,
          position: ['bottomLeft'],
          onChange: (page) => {
            setCurrentPage(page);
            console.log('切换到第', page, '页');
          },
        }}
      />

      <Modal
        title="编辑用户"
        open={editDialogVisible}
        onOk={handleEditSubmit}
        onCancel={handleEditCancel}
        okText="确定"
        cancelText="取消"
      >
        <Form
          {...formItemLayout}
          form={form}
          name="editUser"
        >
          <Form.Item
            name="name"
            label="用户名"
            rules={[{
              required: true,
              message: '请输入用户名!',
            }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="password"
            label="密码"
            rules={[{
              required: true,
              message: '请输入密码!',
            }]}
            hasFeedback
          >
            <Input.Password />
          </Form.Item>

          <Form.Item
            name="confirmpassword"
            label="确认密码"
            dependencies={['password']}
            hasFeedback
            rules={[{
              required: true,
              message: '请确认密码!',
            }, ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue('password') === value) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error('两次输入的密码不一致!'));
              },
            })]}
          >
            <Input.Password />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default UserTable;
