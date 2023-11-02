
import { useEffect } from "react";
import Icons from "../Icons";

export default function LineChart() {
  useEffect(() => {
    
  }, []);

  return <div className="flex absolute top-2.5 right-2.5 z-10">
    <div className="mr-2.5 p-2.5 rounded-[20px] border-[#ffffff33] border-[0.5px] bg-[#142428cc] flex justify-center items-center cursor-pointer"><Icons.Search /></div>
    <div className="mr-2.5 p-2.5 rounded-[20px] border-[#ffffff33] border-[0.5px] bg-[#142428cc] flex justify-center items-center cursor-pointer"><Icons.Earth /></div>
    <div className="mr-2.5 p-2.5 rounded-[20px] border-[#ffffff33] border-[0.5px] bg-[#142428cc] flex justify-center items-center cursor-pointer"><Icons.Set /></div>
    <div className="mr-2.5 p-2.5 rounded-[20px] border-[#ffffff33] border-[0.5px] bg-[#142428cc] flex justify-center items-center cursor-pointer"><Icons.User /> <span className="text-sm text-[#ffffffcc] ml-1.5">登录</span></div>
  </div>;
}
