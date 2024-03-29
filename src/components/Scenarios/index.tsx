import {
  Avatar,
  Button,
  Dropdown,
  Input,
  Modal,
  Pagination,
} from "@douyinfe/semi-ui";
import { useAtom } from "jotai";
import { useCallback, useEffect, useState } from "react";
import useSWR from "swr";

import Icons from "@/components/Icons";
import { eventEmitter } from "@/event";
import { userAtom } from "@/globals/user";
import useT from "@/hooks/use-t";
import { queryProject } from "@/services/project";
import { cn } from "@/utils/shadcn";

import styles from "./index.module.scss";

import NoData from "../NoData";
import TemplateSkeleton from "../TemplateSkeleton";
import SaveBtn from "./SaveBtn";
import ScenarioCard from "./ScenarioCard";
import { Projects } from "./projects";

interface UserProps {
  className?: string;
  icon?: React.ReactNode;
  style?: React.CSSProperties;
}

const Scenarios: React.FC<UserProps> = (props) => {
  const { className, icon, style } = props;
  const t = useT("scenarios");
  const [currentUser] = useAtom(userAtom);
  // const currentUser = {};
  const [params, setParams] = useState({
    pageNum: 0,
    pageSize: 10,
  });
  const [queryBody, setQueryBody] = useState<API.QueryProjectBody>({
    keyword: "",
    allPublicFlag: true,
  });

  const { data, error, isLoading, isValidating, mutate } = useSWR(
    ["/api/project", params, queryBody],
    () => queryProject(params, queryBody),
    {
      revalidateOnFocus: false,
      revalidateIfStale: false,
    },
  );

  useEffect(() => {
    eventEmitter.on("refresh_projectList", mutate);
    return () => {
      eventEmitter.off("refresh_projectList");
    };
  }, []);

  return (
    <div
      className={cn(
        className,
        "text-white px-4 py-2 flex flex-col h-full",
        styles.scenarios,
      )}
    >
      <div className="flex w-full justify-between items-center">
        <span className="text-sm">{t("scenarios")}</span>
        {/* 用户登陆后使用的场景相关功能，目前直接设置为开启 */}
        {currentUser.name && <SaveBtn />}
      </div>
      {currentUser.name && (
        <>
          <Input
            type="search"
            placeholder={t("search")}
            className="my-4 h-8 bg-[#142428BF] border border-gray-200 border-opacity-25"
            onChange={(val) =>
              setQueryBody((old) => ({
                ...old,
                keyword: val,
              }))
            }
          />
        </>
      )}

      {/* 推荐的场景（官方提供） */}
      <div className="flex-1 overflow-auto pr-2">
        {!currentUser.name && (
          <div className="opacity-60 py-4 text-sm">{t("exampleTitle")}</div>
        )}
        <div className="w-full flex flex-col gap-2">
          {isValidating ? (
            new Array(6)
              .fill(0)
              .map((i, index) => <TemplateSkeleton key={index} />)
          ) : !data || data.total === 0 ? (
            <NoData />
          ) : (
            data.rows.map((item, index) => {
              return <ScenarioCard data={item} key={item.id} />;
            })
          )}
        </div>
      </div>

      <Pagination
        currentPage={params.pageNum + 1}
        pageSize={params.pageSize}
        size="small"
        className="mx-auto"
        total={data?.total}
        showSizeChanger={false}
        onChange={(pageNum, pageSize) => setParams({ pageNum, pageSize })}
        // hideOnSinglePage
      />
    </div>
  );
};

export default Scenarios;
