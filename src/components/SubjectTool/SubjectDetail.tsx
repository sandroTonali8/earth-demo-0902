import {
  Image,
  Radio,
  RadioGroup,
  Skeleton,
  Table,
  Tag,
} from "@douyinfe/semi-ui";
import { useEffect, useMemo, useState } from "react";

import SubjectDetailSkeleton from "@/components/SubjectDetailSkeleton";
import useT from "@/hooks/use-t";
import { cn } from "@/utils/shadcn";

import style from "./detailContent.module.scss";

import Tooltip from "../Tooltip";

type TemporalType = {
  geologicTime?: string;
  geologicalBase: string;
  geologicalTop: string;
  gtsVersion: string;
};
type SpatialType = {
  elevation?: string;
  maxX: string;
  maxY: string;
  minX: string;
  minY: string;
  resolution?: string;
};

const DetailContent = ({
  data,
  type,
}:
  | {
      data: API.DataListLiType;
      type: string;
    }
  | {
      data: API.DataListLiType;
      type: string;
    }) => {
  const t = useT("SubjectDetail");
  const t2 = useT("map.SubjectTool");

  const [tab, setTab] = useState<"detail" | "atoms">("detail");
  const [temporal, setTemporal] = useState<TemporalType>({
    geologicTime: "",
    geologicalBase: "",
    geologicalTop: "",
    gtsVersion: "",
  });
  const [spatial, setSpatial] = useState<SpatialType>({
    elevation: "",
    maxX: "",
    maxY: "",
    minX: "",
    minY: "",
    resolution: "",
  });
  const [atomList, setAtomList] = useState();

  const MessageItems = useMemo(() => {
    if (data) {
      return [
        // {
        //   key: t("version"),
        //   value: data.outid,
        // },
        {
          key: t("source"),
          value: data.authorName,
        },
        // {
        //   key: t("discipline"),
        //   value: data.userName,
        // },
        {
          key: t("keywords"),
          value: data.tagNameList || [],
          type: "tags",
        },
        {
          key: t("createTime"),
          value: data.createDate,
        },
      ];
    }
    return [];
  }, [data]);

  // const MessageItems = [
  //   // {
  //   //   key: t("version"),
  //   //   value: data.outid,
  //   // },
  //   {
  //     key: t("source"),
  //     value: data.authorName,
  //   },
  //   // {
  //   //   key: t("discipline"),
  //   //   value: data.userName,
  //   // },
  //   {
  //     key: t("keywords"),
  //     value: data.tagNameList || [],
  //     type: "tags",
  //   },
  //   {
  //     key: t("createTime"),
  //     value: data.createDate,
  //   },
  // ];
  const getNodeFromField = (
    value: any,
    label: string,
    type: "status" | "tags" | "url" | "time" | undefined = undefined,
  ) => {
    if (!value) return null;
    if (type === "status")
      return (
        <div className={style.meta_item} key={label}>
          <label>{label}</label>{" "}
          <p className="primary-color w-[10.56rem]">{value}</p>
        </div>
      );
    if (type === "tags")
      return (
        <div className={style.meta_item} key={label}>
          <label>{label}</label>{" "}
          <div className="flex flex-wrap w-[10.56rem]">
            {value
              ? value.map((tag: string) => {
                  return tag !== "LinkData" ? (
                    <Tooltip content={tag} key={tag}>
                      <Tag color="red" key={tag}>
                        {tag}
                      </Tag>
                    </Tooltip>
                  ) : (
                    ""
                  );
                })
              : ""}
          </div>
        </div>
      );
    if (type === "url")
      return (
        <div className={style.meta_item} key={label}>
          <label>{label}</label> <a>{value}</a>
        </div>
      );
    return (
      <div className={style.meta_item} key={label}>
        <label>{label}</label> <p className="w-[10.56rem]">{value}</p>
      </div>
    );
  };

  const thumbnail = useMemo(() => {
    return <img src="./default.jpg" />;
  }, [data]);
  const isRepository = useMemo(() => {
    return data?.tagNameList?.includes("Repository");
  }, [data]);

  const setTemporalSpatial = () => {
    const _temporal = data.payload.temporal.replace(`/\\/g`, "");
    const temporalObj = JSON.parse(_temporal);
    setTemporal(temporalObj);
    const _space = data.payload.space.replace(`/\\/g`, "");
    const spaceObj = JSON.parse(_space);
    setSpatial(spaceObj);
  };

  const setAtomTemporal = () => {
    const temporalObj = {
      // geologicTime: data.payload.baseInfo.geologicTime.replace(`'\"'`,''),
      geologicalBase: data.payload.baseInfo.geologicalBase,
      geologicalTop: data.payload.baseInfo.geologicalTop,
      gtsVersion: data.payload.baseInfo.gtsVersion,
    };
    setTemporal(temporalObj);
    const spaceObj = {
      maxX: data.payload.baseInfo.maxX,
      maxY: data.payload.baseInfo.maxY,
      minX: data.payload.baseInfo.minX,
      minY: data.payload.baseInfo.minY,
    };
    setSpatial(spaceObj);
  };

  useEffect(() => {
    if (!data) {
      return;
    }
    if (type === "dataSet") {
      setAtomList(data.ext.children);
      setTemporalSpatial();
    } else {
      setAtomTemporal();
    }
  }, [data]);

  const columns = [
    {
      title: "Name",
      dataIndex: "title",
    },
    {
      title: "AuthorName",
      dataIndex: "authorName",
    },
    {
      title: "CreateDate",
      dataIndex: "createDate",
    },
  ];

  return (
    <div className={cn(style.detail_content, "semi-always-dark z-50")}>
      {data ? (
        <>
          <div className="border-r border-[#505B5F]">
            <Image
              className="w-full h-[14rem]"
              src={data.cover || "./default.jpg"}
              fallback={thumbnail}
            />
            <div className="flex flex-col max-h-92 px-5 overflow-auto">
              <p className="pt-5 pb-5 font-bold font-6 break-words text-white text-base">
                {data.title}
                {isRepository && (
                  <span className="text-[#84B6AD] text-[10px] ml-2 border border-[#84B6AD] rounded px-1 whitespace-nowrap ">
                    {t2("selfBuilt")}
                  </span>
                )}
              </p>
              <div className="items">
                <div className="item">
                  {MessageItems.map((item) =>
                    getNodeFromField(item.value, item.key, item.type as any),
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="h-full pb-2 pl-0 pt-4 overflow-hidden">
            <div className="flex flex-col h-full pt-t pr-2.5 pl-3.5 overflow-hidden">
              <div className="font-bold mt-0 mb-5 mx-auto text-center rounded">
                <RadioGroup
                  value={tab}
                  onChange={(e) => setTab(e.target.value)}
                  type="button"
                  buttonSize="large"
                >
                  <Radio value="detail">{t("dataDetail")}</Radio>
                  {type === "dataSet" && (
                    <Radio value="atoms">{t("linkAtoms")}</Radio>
                  )}
                </RadioGroup>
              </div>
              {tab === "detail" ? (
                <div className="flex flex-col overflow-auto min-h-[32rem]">
                  <div className="relative flex pl-1 flex-col before:content-[''] before:absolute before:block before:top-0.5 before:w-1 before:h-4 before:bg-[rgba(252,76,2,0.8)]">
                    <div className="flex align-center h-4 mb-3 pl-2.5 font-bold font-4 text-white">
                      {t("desc")}
                    </div>
                    <div className="ml-3 pr-1.5">
                      <p
                        className={cn(
                          "block break-word h-[6.5rem] overflow-y-auto text-white",
                        )}
                      >
                        {data.desc}
                      </p>
                    </div>
                  </div>
                  {["spatial", "temporal"].map((field) => {
                    const value = field === "temporal" ? temporal : spatial;
                    return (
                      <div
                        className="relative flex pl-1 flex-col before:content-[''] before:absolute before:block  before:top-0.5 before:w-1 before:h-4 before:bg-[rgba(252,76,2,0.8)] mt-3"
                        key={field}
                      >
                        <span className="flex align-center h-4 mb-3 pl-2.5 font-bold font-4 text-white">
                          {t(field)}
                        </span>
                        <div className="relative h-full mr-2 mb-2 ml-1 p-5 bg-[#3F4B4F] rounded-lg flex flex-wrap">
                          {Object.entries(value ?? {}).map(([key, val]: any) =>
                            val !== undefined && val !== null && val !== "" ? (
                              typeof val !== "object" ? (
                                <p
                                  key={key}
                                  className="m-3 text-base text-white w-[50%] !mb-1 max-w-[12.8rem] text-wrap whitespace-wrap overflow-hidden text-ellipsis"
                                >
                                  {" "}
                                  <label className="text-[#BCC0C1] mr-1">
                                    {key}:
                                  </label>{" "}
                                  {val}
                                </p>
                              ) : (
                                <div className="mx-3" key={key}>
                                  {Object.entries(val).map(([key2, val2]) => (
                                    <p
                                      className="inline-block mr-4 my-2 w-[43%]"
                                      key={key2}
                                    >
                                      {" "}
                                      <label className="ml-1.5 whitespace-normal">
                                        {key2}:
                                      </label>{" "}
                                      {val2}
                                    </p>
                                  ))}
                                </div>
                              )
                            ) : null,
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className={"min-h-[32rem]  " + style.atomTable}>
                  <Table
                    columns={columns}
                    dataSource={atomList}
                    pagination={{ formatPageText: false }}
                    scroll={{ y: 400 }}
                  />
                </div>
              )}
            </div>
          </div>
        </>
      ) : (
        <Skeleton
          placeholder={<SubjectDetailSkeleton />}
          loading={!data}
        ></Skeleton>
      )}
    </div>
  );
};

export default DetailContent;
