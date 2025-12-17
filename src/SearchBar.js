import { Input, Button, Modal, message, Form } from 'antd';
import React, { useState, useRef } from 'react';
import AddNew from './AddNew';

const SearchBar = () => {
  const [open, setOpen] = useState(false);
  const formRef = useRef(null);

  const showModal = () => {
    setOpen(true);
  };

  const handleOk = () => {
    if (formRef.current) {
      formRef.current.submit();
    }
  };

  const handleCancel = () => {
    if (formRef.current) {
      formRef.current.reset();
    }
    setOpen(false);
  };

  const onSearch = (values) => {
    const keyword = values.keyword;
    if (!keyword || keyword.trim() === '') {
      message.warning('请输入查询关键词!');
      return;
    }
    console.log('搜索用户:', keyword);
    message.info('搜索功能暂未实现（前端练习项目）');
  };

  const handleSubmit = (values) => {
    console.log('提交用户数据:', values);
    message.success('添加用户成功!');
    if (formRef.current) {
      formRef.current.reset();
    }
    setOpen(false);
  };

  return (
    <>
      <Form layout="inline" onFinish={onSearch} style={{ marginBottom: '16px' }}>
        <Form.Item label="用户名" name="keyword">
          <Input placeholder="请输入用户名" style={{ width: 200 }} />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit">
            查询用户
          </Button>
        </Form.Item>
        <Form.Item>
          <Button type="primary" onClick={showModal}>
            添加用户
          </Button>
        </Form.Item>
      </Form>

      <Modal
        title="添加新用户"
        open={open}
        onOk={handleOk}
        onCancel={handleCancel}
        okText="确定"
        cancelText="取消"
      >
        <AddNew ref={formRef} onSubmit={handleSubmit} />
      </Modal>
    </>
  );
};

export default SearchBar;
