import { Pagination } from "@douyinfe/semi-ui";
import React, { useState } from "react";
import styled from "styled-components";

import { JSONCard } from "./JSONCard";

import type { ImageryLayerFeatureInfo } from "cesium";

const Container = styled.div`
  table {
    color: white;
    width: 100%;
    td {
      padding: 3px;
      vertical-align: middle;
      text-align: left;
    }
  }
`;

interface QueryResultCardProps {
  features: ImageryLayerFeatureInfo[];
}
const QueryResultCard: React.FC<QueryResultCardProps> = ({ features }) => {
  const [current, setCurrent] = useState(1);

  return (
    <div className="w-full text-white">
      <Pagination
        className="mb-2"
        size="small"
        pageSize={1}
        currentPage={current}
        onChange={setCurrent}
        total={features.length}
        hideOnSinglePage
      />
      <h3>{features[current - 1]?.name}</h3>
      <div className="w-full max-h-80 overflow-auto">
        {features[current - 1]?.data.properties ? (
          <JSONCard json={features[current - 1]?.data.properties} />
        ) : (
          <Container
            dangerouslySetInnerHTML={{
              __html: features[current - 1]?.description ?? "",
            }}
          />
        )}
      </div>
    </div>
  );
};

export default QueryResultCard;
