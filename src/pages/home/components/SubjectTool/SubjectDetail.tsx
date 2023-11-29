import { IconLoading, IconSpin, IconTickCircle } from "@douyinfe/semi-icons";
import {
  Button,
  Divider,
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
      type: "dataAtom";
    }
  | {
      data: API.DataListLiType;
      type: "dataSet";
    }) => {
  const t = useT("SubjectDetail");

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
    {
      key: t("version"),
      value: data.outid,
    },
    {
      key: t("source"),
      value: data.authorName,
    },
    {
      key: t("discipline"),
      value: data.userName,
    },
    {
      key: t("keywords"),
      value: data.subjectNameList,
      type: "tags",
    },
    {
      key: t("createTime"),
      value: data.createDate,
      type: "time",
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
          <label>{label}</label> <p className="primary-color">{value}</p>
        </div>
      );
    if (type === "tags")
      return (
        <div className={style.meta_item} key={label}>
          <label>{label}</label>{" "}
          <p>
            {value.map((tag: string) => (
              <Tag color="red" key={tag}>
                {" "}
                {tag}{" "}
              </Tag>
            ))}
          </p>
        </div>
      );
    if (type === "url")
      return (
        <div className={style.meta_item} key={label}>
          <label>{label}</label> <a>{value}</a>
        </div>
      );
    if (type === "time")
      return (
        <div className={style.meta_item} key={label}>
          <label>{label}</label> {new Date(+value).toLocaleDateString()}
        </div>
      );
    return (
      <div className={style.meta_item} key={label}>
        <label>{label}</label> <p>{value}</p>
      </div>
    );
  };

  const setTemporalSpatial = () => {
    // const _temporal = data.payload.temporal.replace(`/\\/g`, "");
    // const temporalObj = JSON.parse(_temporal);
    // setTemporal(temporalObj);
    // const _space = data.payload.space.replace(`/\\/g`, "");
    // const spaceObj = JSON.parse(_space);
    // setSpatial(spaceObj);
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
      setAtomList(data.children);
      // setTemporalSpatial();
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
      title: "DataType",
      dataIndex: "type",
    },
    {
      title: "AtomType",
      dataIndex: "userName",
    },
  ];

  return (
    <div className={style.detail_content}>
      <div className="relative">
        <div className="flex items-center">
          <Image
            className="w-full shadow-sm rounded-tl-2.5"
            src={data.authorAvatar}
            fallback={
              "https://resource.deep-time.org/resource/mapViewPic/Thumbnail.png"
            }
          />
        </div>
        <div className="flex flex-col max-h-92 px-5 overflow-auto">
          <p className="pt-5 pb-5 font-bold font-6 break-words">{data.title}</p>
          <div className="items">
            <div className="item">
              {MessageItems.map((item) =>
                getNodeFromField(item.value, item.key, item.type as any),
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="h-full p-1 pl-0 overflow-hidden">
        <div className="flex flex-col h-full pt-t pr-1.5 pl-3.5 overflow-hidden">
          <div className="w-[52%] font-bold mt-0 mb-5 mx-auto text-center rounded">
            <RadioGroup
              value={tab}
              onChange={(e) => setTab(e.target.value)}
              type="button"
              buttonSize="middle"
            >
              <Radio value="detail">{t("dataDetail")}</Radio>
              {type === "dataSet" && (
                <Radio value="atoms">{t("linkAtoms")}</Radio>
              )}
            </RadioGroup>
          </div>
          {tab === "detail" ? (
            <div className="flex flex-col overflow-auto min-h-[31rem]">
              <div className="relative flex pl-1 flex-col before:content-[''] before:absolute before:block before:w-1 before:h-4 before:bg-[rgba(252,76,2,0.8)]">
                <div className="flex align-center h-4 mb-1 pl-2.5 font-bold font-4">
                  {t("desc")}
                </div>
                <div className="ml-4">
                  <p className="break-word">{data.desc}</p>
                  <Divider style={{ marginTop: 12, marginBottom: 12 }} />
                </div>
              </div>

              {["spatial", "temporal"].map((field) => {
                const value = field === "temporal" ? temporal : spatial;
                return (
                  <div
                    className="relative flex pl-1 flex-col before:content-[''] before:absolute before:block before:w-1 before:h-4 before:bg-[rgba(252,76,2,0.8)]"
                    key={field}
                  >
                    <span className="flex align-center h-4 mb-1 pl-2.5 font-bold font-4">
                      {t(field)}
                    </span>
                    <div className="relative h-full mr-2 mb-2 ml-1 p-5">
                      {Object.entries(value ?? {}).map(([key, val]: any) =>
                        val !== undefined && val !== null && val !== "" ? (
                          typeof val !== "object" ? (
                            <p key={key} className="m-3 text-base">
                              {" "}
                              <label className="ml-1.5 whitespace-wrap">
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
