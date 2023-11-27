const TemplateSkeleton = () => {
  return (
    <>
      {new Array(6).fill(0).map((item, index) => (
        <div
          key={index}
          className="
          p-2 h-25 rounded-md  
          flex gap-2 items-center animate-twPulse animate-infinite m-1 bg-[#444F52]/90"
        >
          <div className="rounded-md h-14 bg-slate-200/20 basis-2/5"></div>
          <div className="basis-3/5 flex flex-col gap-2">
            <div className="rounded-md bg-slate-200/20 h-3"></div>
            <div className="rounded-md bg-slate-200/20 h-3"></div>
            <div className="rounded-md w-[70%] bg-slate-200/20 h-3"></div>
          </div>
        </div>
      ))}
    </>
  );
};

export default TemplateSkeleton;
