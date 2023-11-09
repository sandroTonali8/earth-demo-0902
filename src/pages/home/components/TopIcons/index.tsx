import Icons from "@/components/Icons";
import { LangSwitcher } from "@/components/LangSwitcher";
import useT from "@/hooks/use-t";

export default function TopIcons() {
  const t = useT("header");

  const IconList = [
    {
      key: "search",
      icon: <Icons.Search className="text-lg m-2" />,
    },
    {
      key: "lang",
      icon: <LangSwitcher className="p-2" />,
    },
    {
      key: "setting",
      icon: <Icons.Setting className="text-lg m-2" />,
    },
    {
      name: t("login"),
      key: "user",
      icon: <Icons.User className="text-lg m-2" />,
    },
  ];

  return (
    <div className="flex absolute top-2.5 right-5 z-10 gap-2.5">
      {IconList.map((item) => (
        <div
          key={item.key}
          className="rounded-[20px] border-white/20 border-[0.5px] bg-component-background flex justify-center items-center cursor-pointer hover:bg-primary"
        >
          {item.icon}
          {!!item.name && (
            <span className="text-sm text-white mr-2">{item.name}</span>
          )}
        </div>
      ))}
    </div>
  );
}
