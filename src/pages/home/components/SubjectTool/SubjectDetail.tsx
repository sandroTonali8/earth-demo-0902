import {
  Image,
  Radio,
  RadioGroup,
  Table,
  Tag,
  Tooltip,
} from "@douyinfe/semi-ui";
import { useEffect, useMemo, useState } from "react";

import useT from "@/hooks/use-t";
import { cn } from "@/utils/shadcn";

import style from "./detailContent.module.scss";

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

  const MessageItems = [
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
              ? value.map((tag: any) => (
                  <Tooltip content={typeof tag === "object" ? tag.name : tag}>
                    <Tag
                      color="red"
                      key={typeof tag === "object" ? tag.name : tag}
                    >
                      {typeof tag === "object" ? tag.name : tag}
                    </Tag>
                  </Tooltip>
                ))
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
    return <img src='./default.jpg'/>;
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
    if (type === "dataSet") {
      setAtomList(data.ext.children);
      setTemporalSpatial();
    } else {
      setAtomTemporal();
    }
  }, []);

  const columns = [
    {
      title: "Name",
      dataIndex: "title",
    },
    {
      title: "UserName",
      dataIndex: "userName",
    },
    {
      title: "CreateDate",
      dataIndex: "createDate",
    },
  ];

  return (
    <div className={cn(style.detail_content, "z-50")}>
      <div className="relative border-r border-[#505B5F] w-[19.375rem]">
        <div className="flex items-center w-full h-[19.3rem]">
          <Image
            className="w-full max-w-full h-full !rounded-2xl !overflow-hidden"
            src={(type === "dataSet"? data.payload.browseGraph : data.payload.baseInfo.browseGraph) || './default.jpg'}
            fallback={thumbnail}
          />
        </div>
        <div className="flex flex-col max-h-92 px-5 overflow-auto">
          <p className="pt-5 pb-5 font-bold font-6 break-words text-white text-base">
            {data.title}
            {isRepository && (
              <span className="text-[#84B6AD] text-[10px] ml-2 border border-[#84B6AD] rounded px-1 whitespace-nowrap ">{t2("selfBuilt")}</span>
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
      <div className="h-full pb-2 pl-0 pt-4 overflow-hidden flex-grow">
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
            <div className="flex flex-col overflow-auto min-h-[31rem]">
              <div className="relative flex pl-1 flex-col before:content-[''] before:absolute before:block before:top-0.5 before:w-1 before:h-4 before:bg-[rgba(252,76,2,0.8)]">
                <div className="flex align-center h-4 mb-3 pl-2.5 font-bold font-4 text-white">
                  {t("desc")}
                </div>
                <div className="ml-3 pr-1.5">
                  <p className="block w-full break-word h-[4rem] overflow-ellipsis overflow-hidden text-white">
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
                              className="m-3 text-base text-white w-[50%] !mb-1"
                            >
                              {" "}
                              <label className="ml-1.5 whitespace-wrap text-[#BCC0C1] mr-1">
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
            <div className={"min-h-[31rem]  " + style.atomTable}>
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
    </div>
  );
};

export default DetailContent;
