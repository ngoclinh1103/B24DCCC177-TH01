import React, { useState, useEffect } from "react";
import { Table, Form, Input, Button, DatePicker, Select, message } from "antd";
import dayjs from "dayjs";

const { Option } = Select;

const Appointments = () => {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [employees, setEmployees] = useState<any[]>([]);
  const [services, setServices] = useState<any[]>([]);
  const [form] = Form.useForm();

  useEffect(() => {
    setAppointments(JSON.parse(localStorage.getItem("appointments") || "[]"));
    setEmployees(JSON.parse(localStorage.getItem("employees") || "[]"));
    setServices(JSON.parse(localStorage.getItem("services") || "[]"));
  }, []);

  const save = (data: any[]) => {
    setAppointments(data);
    localStorage.setItem("appointments", JSON.stringify(data));
  };

  const onFinish = (values: any) => {
    const date = values.date.format("YYYY-MM-DD");

    const duplicate = appointments.find(
      (a) =>
        a.employee === values.employee &&
        a.date === date &&
        a.time === values.time
    );

    if (duplicate) {
      message.error("Lịch đã bị trùng!");
      return;
    }

    const newData = [
      ...appointments,
      { id: Date.now(), ...values, date, status: "Pending" },
    ];

    save(newData);
    form.resetFields();
  };

  const columns = [
    { title: "Khách", dataIndex: "customer" },
    { title: "Nhân viên", dataIndex: "employee" },
    { title: "Dịch vụ", dataIndex: "service" },
    { title: "Ngày", dataIndex: "date" },
    { title: "Giờ", dataIndex: "time" },
    { title: "Trạng thái", dataIndex: "status" },
  ];

  return (
    <div>
      <h2>Đặt lịch</h2>

      <Form form={form} onFinish={onFinish} layout="inline">
        <Form.Item name="customer">
          <Input placeholder="Tên khách" />
        </Form.Item>

        <Form.Item name="employee">
          <Select placeholder="Nhân viên" style={{ width: 150 }}>
            {employees.map((e) => (
              <Option key={e.name}>{e.name}</Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item name="service">
          <Select placeholder="Dịch vụ" style={{ width: 150 }}>
            {services.map((s) => (
              <Option key={s.name}>{s.name}</Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item name="date">
          <DatePicker />
        </Form.Item>

        <Form.Item name="time">
          <Input placeholder="Giờ" />
        </Form.Item>

        <Button type="primary" htmlType="submit">
          Đặt
        </Button>
      </Form>

      <Table
        style={{ marginTop: 20 }}
        columns={columns}
        dataSource={appointments}
        rowKey="id"
      />
    </div>
  );
};

export default Appointments;