import React, { useEffect, useState } from "react";
import { Card } from "antd";

const Reports = () => {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [services, setServices] = useState<any[]>([]);

  useEffect(() => {
    setAppointments(JSON.parse(localStorage.getItem("appointments") || "[]"));
    setServices(JSON.parse(localStorage.getItem("services") || "[]"));
  }, []);

  const revenue = appointments.length * 100;

  return (
    <div>
      <h2>Thống kê</h2>

      <Card> Tổng lịch hẹn: {appointments.length}</Card>

      <Card style={{ marginTop: 20 }}>Doanh thu ước tính: {revenue}</Card>
    </div>
  );
};

export default Reports;