import { Space, Table, Button, Modal, message, Form, Input } from 'antd';
import React, { useState } from 'react';

const formItemLayout = {
  labelCol: { xs: { span: 24 }, sm: { span: 6 } },
  wrapperCol: { xs: { span: 24 }, sm: { span: 18 } },
};

// 虚拟数据
const initialData = [
  {
    key: '1',
    id: 1,
    questionText: '什么是React？',
    options: 'A. 一个库, B. 一个框架, C. 一个语言, D. 一个数据库',
    answer: 'A',
  },
  {
    key: '2',
    id: 2,
    questionText: 'React的生命周期函数有哪些？',
    options: 'A. componentDidMount, B. componentDidUpdate, C. componentWillUnmount, D. 以上都是',
    answer: 'D',
  },
  {
    key: '3',
    id: 3,
    questionText: 'React的状态管理有哪些方式？',
    options: 'A. Redux, B. MobX, C. Context API, D. 以上都是',
    answer: 'D',
  },
  {
    key: '4',
    id: 4,
    questionText: 'React的性能优化手段有哪些？',
    options: 'A. 代码分割, B. 懒加载, C. 服务器端渲染, D. 以上都是',
    answer: 'D',
  },
  {
    key: '5',
    id: 5,
    questionText: 'React的路由管理有哪些方式？',
    options: 'A. React Router, B. Next.js, C. Reach Router, D. 以上都是',
    answer: 'D',
  },
];

const QuestionTable = () => {
  const [data, setData] = useState(initialData);
  const [editDialogVisible, setEditDialogVisible] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(null);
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
      title: '题目',
      dataIndex: 'questionText',
      key: 'questionText',
      width: 250,
    },
    {
      title: '选项',
      dataIndex: 'options',
      key: 'options',
      width: 300,
    },
    {
      title: '答案',
      dataIndex: 'answer',
      key: 'answer',
      width: 80,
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
    setCurrentQuestion(record);
    // 解析选项字符串
    const optionsArray = record.options.split(', ');
    const optionsObj = {};
    optionsArray.forEach((opt) => {
      const [letter, text] = opt.split('. ');
      optionsObj[letter.toLowerCase()] = text;
    });

    form.setFieldsValue({
      question: record.questionText,
      optiona: optionsObj.a || '',
      optionb: optionsObj.b || '',
      optionc: optionsObj.c || '',
      optiond: optionsObj.d || '',
      answer: record.answer.toLowerCase(),
    });
    setEditDialogVisible(true);
  };

  const handleEditSubmit = () => {
    form.validateFields()
      .then((values) => {
        console.log('编辑题目:', values);
        message.success('更新题目成功!');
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
      content: '此操作将永久删除该题目, 是否继续?',
      okText: '确定',
      cancelText: '取消',
      type: 'warning',
      onOk: () => {
        console.log('删除题目:', record.id);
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
        title="编辑题目"
        open={editDialogVisible}
        onOk={handleEditSubmit}
        onCancel={handleEditCancel}
        okText="确定"
        cancelText="取消"
        width={600}
      >
        <Form
          {...formItemLayout}
          form={form}
          name="editQuestion"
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
      </Modal>
    </>
  );
};

export default QuestionTable;
