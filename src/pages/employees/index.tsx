import React, { useState, useEffect } from "react";
import { Table, Button, Modal, Form, Input, InputNumber } from "antd";

const Employees = () => {
  const [employees, setEmployees] = useState<any[]>([]);
  const [visible, setVisible] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    const data = localStorage.getItem("employees");
    if (data) setEmployees(JSON.parse(data));
  }, []);

  const saveData = (data: any[]) => {
    setEmployees(data);
    localStorage.setItem("employees", JSON.stringify(data));
  };

  const addEmployee = (values: any) => {
    const newData = [...employees, { id: Date.now(), ...values }];
    saveData(newData);
    setVisible(false);
    form.resetFields();
  };

  const deleteEmployee = (id: number) => {
    saveData(employees.filter((e) => e.id !== id));
  };

  const columns = [
    { title: "Tên", dataIndex: "name" },
    { title: "Giờ bắt đầu", dataIndex: "start" },
    { title: "Giờ kết thúc", dataIndex: "end" },
    { title: "Số khách/ngày", dataIndex: "limit" },
    {
      title: "Action",
      render: (_: any, r: any) => (
        <Button danger onClick={() => deleteEmployee(r.id)}>
          Xóa
        </Button>
      ),
    },
  ];

  return (
    <div>
      <h2>Quản lý nhân viên</h2>

      <Button type="primary" onClick={() => setVisible(true)}>
        Thêm nhân viên
      </Button>

      <Table columns={columns} dataSource={employees} rowKey="id" />

      <Modal
        visible={visible}
        onCancel={() => setVisible(false)}
        onOk={() => form.submit()}
        title="Thêm nhân viên"
        >
        <Form form={form} onFinish={addEmployee}>
          <Form.Item name="name" label="Tên">
            <Input />
          </Form.Item>

          <Form.Item name="start" label="Giờ bắt đầu">
            <Input />
          </Form.Item>

          <Form.Item name="end" label="Giờ kết thúc">
            <Input />
          </Form.Item>

          <Form.Item name="limit" label="Số khách tối đa">
            <InputNumber />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Employees;