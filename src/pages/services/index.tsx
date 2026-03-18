import React, { useState, useEffect } from "react";
import { Table, Button, Modal, Form, Input, InputNumber } from "antd";

const Services = () => {
  const [services, setServices] = useState<any[]>([]);
  const [visible, setVisible] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    const data = localStorage.getItem("services");
    if (data) setServices(JSON.parse(data));
  }, []);

  const saveData = (data: any[]) => {
    setServices(data);
    localStorage.setItem("services", JSON.stringify(data));
  };

  const addService = (values: any) => {
    const newData = [...services, { id: Date.now(), ...values }];
    saveData(newData);
    setVisible(false);
    form.resetFields();
  };

  const columns = [
    { title: "Tên dịch vụ", dataIndex: "name" },
    { title: "Giá", dataIndex: "price" },
    { title: "Thời gian (phút)", dataIndex: "duration" },
  ];

  return (
    <div>
      <h2>Quản lý dịch vụ</h2>

      <Button type="primary" onClick={() => setVisible(true)}>
        Thêm dịch vụ
      </Button>

      <Table columns={columns} dataSource={services} rowKey="id" />

    <Modal
        visible={visible}
        onCancel={() => setVisible(false)}
        onOk={() => form.submit()}
        title="Thêm dịch vụ"
        >
        <Form form={form} onFinish={addService}>
          <Form.Item name="name" label="Tên dịch vụ">
            <Input />
          </Form.Item>

          <Form.Item name="price" label="Giá">
            <InputNumber />
          </Form.Item>

          <Form.Item name="duration" label="Thời gian">
            <InputNumber />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Services;