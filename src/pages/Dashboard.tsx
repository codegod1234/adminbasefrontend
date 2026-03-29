import React from 'react';
import { Card, Row, Col, Statistic } from 'antd';

const Dashboard: React.FC = () => {
  return (
    <div>
      <h1>仪表盘</h1>
      <Row gutter={16}>
        <Col span={8}>
          <Card>
            <Statistic title="欢迎使用" value="AI 插槽基座" />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;