import { Input, Button, Modal, message, Form } from 'antd';
import React, { useState, useRef, forwardRef, useImperativeHandle } from 'react';

const formItemLayout = {
  labelCol: { xs: { span: 24 }, sm: { span: 6 } },
  wrapperCol: { xs: { span: 24 }, sm: { span: 18 } },
};

const AddQuestionForm = forwardRef(({ onSubmit }, ref) => {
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
      name="addQuestion"
      onFinish={onFinish}
      scrollToFirstError
    >
      <Form.Item
        name="question"
        label="题目"
        rules={[{
          required: true,
          message: '请输入题目!',
        }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        name="optiona"
        label="选项a"
        rules={[{
          required: true,
          message: '请输入选项a!',
        }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        name="optionb"
        label="选项b"
        rules={[{
          required: true,
          message: '请输入选项b!',
        }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        name="optionc"
        label="选项c"
        rules={[{
          required: true,
          message: '请输入选项c!',
        }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        name="optiond"
        label="选项d"
        rules={[{
          required: true,
          message: '请输入选项d!',
        }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        name="answer"
        label="答案"
        rules={[{
          required: true,
          message: '请输入答案!',
        }]}
      >
        <Input placeholder="请输入答案选项(a/b/c/d)" />
      </Form.Item>
    </Form>
  );
});

const SearchQuestion = () => {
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
    console.log('搜索题目:', keyword);
    message.info('搜索功能暂未实现（前端练习项目）');
  };

  const handleSubmit = (values) => {
    console.log('提交题目数据:', values);
    message.success('添加题目成功!');
    if (formRef.current) {
      formRef.current.reset();
    }
    setOpen(false);
  };

  return (
    <>
      <Form layout="inline" onFinish={onSearch} style={{ marginBottom: '16px' }}>
        <Form.Item label="题目" name="keyword">
          <Input placeholder="请输入题目关键词" style={{ width: 200 }} />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit">
            查询题目
          </Button>
        </Form.Item>
        <Form.Item>
          <Button type="primary" onClick={showModal}>
            添加题目
          </Button>
        </Form.Item>
      </Form>

      <Modal
        title="添加题目"
        open={open}
        onOk={handleOk}
        onCancel={handleCancel}
        okText="确定"
        cancelText="取消"
        width={600}
      >
        <AddQuestionForm ref={formRef} onSubmit={handleSubmit} />
      </Modal>
    </>
  );
};

export default SearchQuestion;
