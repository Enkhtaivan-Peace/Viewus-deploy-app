import React from "react";
import { useNavigate } from "react-router-dom";
import { Row } from "react-grid-system";
import useLayout from "components/layouts/hooks/useLayout";

const CustomersEdit = () => {
  const navigate = useNavigate();
  const { checkPageName, pageName } = useLayout();
  return (
    <div>
      <Row>edit</Row>
    </div>
  );
};

export default CustomersEdit;
