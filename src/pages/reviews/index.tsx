import React, { useState } from "react";
import { Table, Input, Button, Rate } from "antd";

const Reviews = () => {
  const [reviews, setReviews] = useState<any[]>([]);

  const addReview = () => {
    const newData = [
      ...reviews,
      {
        id: Date.now(),
        employee: "Nhân viên A",
        rating: 5,
        comment: "Dịch vụ tốt",
      },
    ];

    setReviews(newData);
  };

  const columns = [
    { title: "Nhân viên", dataIndex: "employee" },
    {
      title: "Rating",
      render: (_: any, r: any) => <Rate disabled defaultValue={r.rating} />,
    },
    { title: "Nhận xét", dataIndex: "comment" },
  ];

  return (
    <div>
      <h2>Đánh giá</h2>

      <Button onClick={addReview}>Demo đánh giá</Button>

      <Table columns={columns} dataSource={reviews} rowKey="id" />
    </div>
  );
};

export default Reviews;