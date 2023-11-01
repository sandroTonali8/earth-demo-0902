import { useRequest } from "ahooks";
import { useEffect, useState } from "react";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { getDataAtom } from "@/services/search";

import Icons from "../UserIcons";
import { Input } from "../ui/input";
import AtomLi from "./AtomLi.tsx";
import GeoTime from "./GeoTime.tsx";

const ActiveSubject = ({
  currentSubject,
}: {
  currentSubject: string | null;
}) => {
  const { data, error, loading, run } = useRequest(
    (param) => getDataAtom(param),
    {
      manual: true,
      onSuccess: (result, params) => {
        console.log("result", result);
      },
    },
  );
  const [params, setParams] = useState({
    top: 0,
    base: 0,
  });

  useEffect(() => {
    if (currentSubject) {
      run({
        keyword: "",
        subject: currentSubject,
        page: 1,
        pageSize: 7,
      });
    }
  }, [currentSubject]);

  const setTime = (val) => {
    setParams(val);
  };

  if (!currentSubject) {
    return <></>;
  }

  return (
    <>
      <div className="text-sm text-white/[0.8]">{currentSubject}</div>
      <Input
        type="search"
        placeholder="搜索数据"
        className="my-2 h-8 bg-[#142428BF] border border-gray-200 border-opacity-25"
      />
      <div className="flex justify-between items-center">
        <div className="flex justify-center items-center">
          <Popover>
            <PopoverTrigger>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger>
                    <div className="flex px-2 py-1 cursor-pointer rounded-md border bg-[#142428BF] border-gray-200 border-opacity-25 items-center justify-between gap-1 text-white text-sm">
                      <Icons.ballIcon />
                      <span>
                        {(params?.base ?? 0) + " - " + (params?.top ?? 0)}
                      </span>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>地质时间筛选</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </PopoverTrigger>
            <PopoverContent className="w-[800px]">
              <GeoTime setParams={setTime} />
            </PopoverContent>
          </Popover>

          <div className="ml-2 flex px-2 py-1 cursor-pointer rounded-md border bg-[#142428BF] border-gray-200 border-opacity-25 items-center justify-between gap-1 text-white text-sm">
            <Icons.drawIcon />
            <span>绘制</span>
          </div>
        </div>
        <div className="text-white/[0.5] text-xs">
          {data?.total} &nbsp;条数据
        </div>
      </div>
      <div className="mt-4">
        {data?.list.map((item, index) => (
          <AtomLi data={item} key={`${item.name}-${index}`} />
        ))}
      </div>
    </>
  );
};

export default ActiveSubject;
