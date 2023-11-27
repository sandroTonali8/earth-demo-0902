import { IconLoading } from "@douyinfe/semi-icons";
import {
  IllustrationNoResult,
  IllustrationNoResultDark,
} from "@douyinfe/semi-illustrations";
import { Button, Empty, Spin } from "@douyinfe/semi-ui";
import { useEffect, useRef, useState } from "react";

import useT from "@/hooks/use-t";

interface GeoTimeProps {
  isEmpty?: boolean;
  onReserch: () => void;
}

const listEmpty = ({ isEmpty, onReserch }: GeoTimeProps) => {
  const t = useT("map.SubjectTool");

  useEffect(() => {}, []);

  const reserch = () => {
    onReserch();
  };

  return (
    <>
      {isEmpty ? (
        <div className="flex flex-col items-center w-full">
          <Empty
            image={<IllustrationNoResult style={{ width: 150, height: 150 }} />}
            darkModeImage={
              <IllustrationNoResultDark style={{ width: 150, height: 150 }} />
            }
            description={t("search_no_results")}
            style={{ padding: 30, color: "#fff" }}
          />
          <Button
            theme="solid"
            type="tertiary"
            style={{ marginRight: 8 }}
            onClick={reserch}
          >
            {t("refresh")}
          </Button>
        </div>
      ) : (
        <div className="flex justify-center w-full pt-[200px] opacity-[0.5]">
          <Spin size="large" indicator={<IconLoading />} />
        </div>
      )}
    </>
  );
};

export default listEmpty;
