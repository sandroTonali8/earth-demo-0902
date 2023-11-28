import { IconLoading, IconSpin, IconTickCircle } from "@douyinfe/semi-icons";
import {
  Button,
  Divider,
  Image,
  ImagePreview,
  Radio,
  RadioGroup,
  Tooltip,
} from "@douyinfe/semi-ui";
import { useEffect, useMemo, useState } from "react";

import Icons from "@/components/Icons";
import useT from "@/hooks/use-t";
import { cn } from "@/utils/shadcn";

// import style from "./index.module.scss";
import style from "./detailContent.module.scss";

type TemporalType = {
  geologicTime: string;
  geologicalBase: string;
  geologicalTop: string;
  gtsVersion: string;
};
type SpatialType = {
  elevation: string;
  maxX: string;
  maxY: string;
  minX: string;
  minY: string;
  resolution: string;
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
  const t = useT("map.SubjectTool");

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
  console.log("456", data);

  // const setTemporalSpatial = () => {
  //   const _space = data.payload.space.replace(`'\'`,'');
  //   const spaceObj = JSON.parse(_space);
  //   setSpatial(spaceObj);

  //   const _temporal = data.payload.temporal.replace(`'\'`,'');
  //   const temporalObj = JSON.parse(_temporal);
  //   setSpatial(temporalObj);
  // };

  // useEffect(() => {
  //   setTemporalSpatial();
  // }, []);

  return (
    <div className={style.detail_content}>
      <div className="relative">
        <div className="flex items-center">
          <Image
            className="w-full shadow-sm h-80 rounded-tl-2.5"
            src={data.authorAvatar}
            fallback={
              "https://resource.deep-time.org/resource/mapViewPic/Thumbnail.png"
            }
          />
        </div>
        <div className="flex flex-col max-h-92 px-5 overflow-auto">
          <p className="pt-7 pb-7 font-bold font-6 break-words">{data.title}</p>
          <div className="items">
            {/* <div className="item">
              {
                !!provider &&
                <div className="meta-item meta-time">
                  <label>{t('provider')}</label>
                  <div>
                    <p>{provider}</p>
                    {email && (
                      <Tooltip
                        mouseLeaveDelay={0}
                        content={t(`sendEmail`)}
                      >
                        <a href={'mailto:' + email} target="_blank" rel="noreferrer">
                          {email}
                        </a>
                      </Tooltip>
                    )}
                  </div>
                </div>
              }
              {
                MessageItems.map((item) => getNodeFromField(item.value, t(item.key), item.type as any))
              }
            </div> */}
          </div>
        </div>
      </div>
      <div className="h-full p-1 pl-0 overflow-hidden">
        <div className="flex flex-col h-full pt-t pr-1.5 pl-3.5 overflow-hidden">
          <div className="w-[50%] font-bold mt-0 mb-10 mx-auto text-center rounded">
            <RadioGroup
              value={tab}
              onChange={(e) => setTab(e.target.value)}
              type="button"
              buttonSize="large"
            >
              <Radio value="detail">{"dataDetail"}</Radio>
              {type === "dataSet" && <Radio value="atoms">{"linkAtoms"}</Radio>}
            </RadioGroup>
          </div>
          {tab === "detail" ? (
            <div className="flex flex-col overflow-auto ">
              <div className="relative flex pl-1 flex-col before:content-[''] before:absolute before:block before:w-1 before:h-4 before:bg-[rgba(252,76,2,0.8)]">
                <div className="flex align-center h-4 mb-5 pl-2.5 font-bold font-4">
                  {"desc"}
                </div>
                <div className="w-full ml-4">
                  <p className="w-full break-word">{data.desc}</p>
                  <Divider style={{ marginTop: 12 }} />
                </div>
              </div>

              {["spatial", "temporal"].map((field) => {
                const value = field === "temporal" ? temporal : spatial;
                return (
                  <div className="item" key={field}>
                    <span className="title">{field}</span>
                    <div className="relative h-full mr-7 mb-7 ml-4 p-5">
                      {Object.entries(value ?? {}).map(([key, val]: any) =>
                        val !== undefined && val !== null && val !== "" ? (
                          typeof val !== "object" ? (
                            <p key={key} className="m-3 text-base">
                              {" "}
                              <label className="ml-1.5 whitespace-nowrap">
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
                                  <label className="ml-1.5 whitespace-nowrap">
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
            // id && <AtomList dataSetId={id} />
            ""
          )}
        </div>
      </div>
    </div>
  );
};

export default DetailContent;
