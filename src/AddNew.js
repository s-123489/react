import { Form, Input, Button, Select } from 'antd';
import React, { forwardRef, useImperativeHandle } from 'react';

const formItemLayout = {
  labelCol: { xs: { span: 24 }, sm: { span: 8 } },
  wrapperCol: { xs: { span: 24 }, sm: { span: 16 } },
};

const AddNew = forwardRef(({ onSubmit }, ref) => {
  const [form] = Form.useForm();

  useImperativeHandle(ref, () => ({
    submit: () => {
      form.submit();
    },
    reset: () => {
      form.resetFields();
    }
  }));

  const onFinish = (values) => {
    console.log('Received values of form: ', values);
    if (onSubmit) {
      onSubmit(values);
    }
  };

  return (
    <Form
      {...formItemLayout}
      form={form}
      name="register"
      onFinish={onFinish}
      initialValues={{ role: 0 }}
      scrollToFirstError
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

      <Form.Item
        name="role"
        label="用户角色"
        rules={[{
          required: true,
          message: '请选择用户角色!',
        }]}
      >
        <Select placeholder="请选择用户角色">
          <Select.Option value={0}>普通用户</Select.Option>
          <Select.Option value={1}>管理员</Select.Option>
        </Select>
      </Form.Item>
    </Form>
  );
});

export default AddNew;
