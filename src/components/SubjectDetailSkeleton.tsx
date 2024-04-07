import {
  Image,
  Radio,
  RadioGroup,
  Skeleton,
  Table,
  Tag,
} from "@douyinfe/semi-ui";

import useT from "@/hooks/use-t";

const SubjectDetailSkeleton = () => {
  const t = useT("SubjectDetail");

  return (
    <div className="flex w-full">
      <div className="border-r border-[#505B5F] w-[310px]">
        <Skeleton
          className="w-full h-[14rem] mb-6"
          placeholder={<Skeleton.Image />}
          loading={true}
        ></Skeleton>
        <div className="flex flex-col max-h-92 px-5 overflow-auto">
          <Skeleton
            className="mb-4 w-20"
            placeholder={<Skeleton.Title style={{ marginBottom: 10 }} />}
            loading={true}
          ></Skeleton>
          <Skeleton
            style={{ width: 200 }}
            className="mb-4"
            placeholder={<Skeleton.Paragraph rows={1} />}
            loading={true}
          ></Skeleton>
          <Skeleton
            style={{ width: 200 }}
            className="mb-4"
            placeholder={<Skeleton.Paragraph rows={1} />}
            loading={true}
          ></Skeleton>
          <Skeleton
            style={{ width: 200 }}
            placeholder={<Skeleton.Paragraph rows={1} />}
            loading={true}
          ></Skeleton>
        </div>
      </div>
      <div className="h-full pb-2 pl-0 pt-4 overflow-hidden w-[490px]">
        <div className="flex flex-col h-full pt-t pr-2.5 pl-3.5 overflow-hidden">
          <div className="font-bold mt-0 mb-5 mx-auto text-center rounded">
            <RadioGroup type="button" buttonSize="large">
              <Radio value="detail">{t("dataDetail")}</Radio>
            </RadioGroup>
          </div>
          <div className="flex flex-col overflow-auto min-h-[32rem]">
            <div className="relative flex pl-1 flex-col before:content-[''] before:absolute before:block before:top-0.5 before:w-1 before:h-4 before:bg-[rgba(252,76,2,0.8)]">
              <div className="flex align-center h-4 mb-3 pl-2.5 font-bold font-4 text-white">
                {t("desc")}
              </div>
              <div className="ml-3 pr-1.5">
                <p className="block w-full break-word h-[6.5rem] bg-[#ffffff0d] overflow-y-auto text-white"></p>
              </div>
            </div>
            {["spatial", "temporal"].map((field) => {
              return (
                <div
                  className="relative flex pl-1 flex-col before:content-[''] before:absolute before:block  before:top-0.5 before:w-1 before:h-4 before:bg-[rgba(252,76,2,0.8)] mt-3"
                  key={field}
                >
                  <span className="flex align-center h-4 mb-3 pl-2.5 font-bold font-4 text-white">
                    {t(field)}
                  </span>
                  <div className="relative h-full mr-2 mb-2 ml-1 p-5 bg-[#ffffff0d] rounded-lg flex flex-wrap"></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubjectDetailSkeleton;
