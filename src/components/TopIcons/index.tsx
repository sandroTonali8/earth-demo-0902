
import { useEffect } from "react";
import Icons from "../Icons";

export default function LineChart() {
  useEffect(() => {
    
  }, []);

  const IconList = [
    {
      icon: <Icons.Search className="text-lg" />,
    },
    {
      icon: <Icons.Earth className="text-lg" />,
    },
    {
      icon: <Icons.Set className="text-lg" />,
    },
    {
      name: '登录',
      icon: <Icons.User className="text-lg" />,
    },
  ];

  return (<div className="flex absolute top-2.5 right-2.5 z-10">
        {IconList.map((item) => (
          <div className="mr-2.5 p-2.5 rounded-[20px] border-[#ffffff33] border-[0.5px] bg-[#142428cc] flex justify-center items-center cursor-pointer hover:bg-primary">{item.icon}
            { item.name ? <span className="text-sm text-[#ffffffcc] ml-1.5">登录</span> : '' }
          </div>
        ))}
  </div>);
}
