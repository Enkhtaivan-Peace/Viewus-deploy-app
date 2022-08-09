import React from "react";
import { Row, Col } from "react-grid-system";
import PpContentControl from "./PpContentControl";
import PpSelect from "./PpSelect";
import PpSlotContents from "./PpSlotContents";
import PpSlotControl from "./PpSlotControl";

const ContentPage = () => {
  return (
    <div style={{ backgroundColor: "#f5f5f5" }}>
      <Row>
        <Col
          md={3.6}
          style={{
            marginRight: "5px",
            backgroundColor: "#fff",
            padding: "0 5px",
            height: "100vh",
          }}
        >
          <PpContentControl />
        </Col>
        <Col
          md={4.6}
          style={{
            marginRight: "5px",
            backgroundColor: "#fff",
            padding: "0 5px",
          }}
        >
          <PpSlotControl />
        </Col>
        <Col md={3.7} style={{ backgroundColor: "#fff", padding: "0 5px" }}>
          <PpSelect />
          <PpSlotContents />
        </Col>
      </Row>
    </div>
  );
};

export default ContentPage;
