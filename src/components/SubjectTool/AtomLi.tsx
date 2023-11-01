import Icons from "../UserIcons";

const AtomLi = ({ data }: any) => {
  const iconClick = () => {
    console.log("data", data);
  };

  return (
    <div className="text-white px-2 w-full rounded-md bg-gray-700 bg-opacity-90 h-[80px] my-1 flex items-center justify-between">
      <div className="flex">
        <img
          src="/public/default.jpg"
          className="w-[80px] h-[60px] rounded-md"
        />
        <div className="flex flex-col justify-between mx-2">
          <div title={data.name} className="text-xs line-clamp-2">
            {data.name}
          </div>
          <span
            title={data.tags}
            className="text-xs truncate max-w-[80px] p-1 text-white/[0.5] rounded-md border border-white border-opacity-10"
          >
            {data.tags}
          </span>
        </div>
      </div>
      <div className="h-full flex flex-col justify-end pb-2">
        <Icons.addIcon className="cursor-pointer" onClick={iconClick} />
      </div>
    </div>
  );
};

export default AtomLi;
