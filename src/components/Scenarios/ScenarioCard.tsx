import useUrlState from "@ahooksjs/use-url-state";
import {
  IconCopy,
  IconDelete,
  IconEdit,
  IconSpin,
  IconTickCircle,
} from "@douyinfe/semi-icons";
import { Image, Popconfirm, Toast } from "@douyinfe/semi-ui";
import ClipboardJS from "clipboard";
import { useAtom } from "jotai";
import moment from "moment";
import { useEffect, useRef, useState } from "react";

import { ScrollArea } from "@/components/ui/scroll-area";
import { eventEmitter } from "@/event";
import { reporterAtom } from "@/globals/reporter";
import { userAtom } from "@/globals/user";
import { useProject } from "@/hooks/use-project";
import useT from "@/hooks/use-t";
import { deleteProject } from "@/services/project";
import { cn } from "@/utils/shadcn";

import Icons from "../Icons";
import Tooltip from "../Tooltip";
import SaveOrUpdateModal from "./SaveOrUpdateModal";

export default function ScenarioCard({ data }: { data: API.ProjectConfig }) {
  const t = useT("saveData");
  const [, setQueryParams] = useUrlState();
  const { project, loadingId } = useProject();
  const added = String(project?.id) === String(data.id);
  const loading = String(loadingId) === String(data.id);
  const [currentUser] = useAtom(userAtom);
  const [reporter, setReporter] = useAtom(reporterAtom);

  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const onConfirm = async () => {
    if (data.id) {
      await deleteProject(data.id);
      eventEmitter.emit("refresh_projectList");
    }
  };
  useEffect(() => {
    if (ref.current) {
      const clipboard = new ClipboardJS(ref.current);

      clipboard.on("success", function (e) {
        reporter?.sendClkEvent("clk", "EarthExplorer_Scenarios_copy", {
          projectUrl: `${location.origin}?projectId=${data.id}`,
        });

        Toast.success(t("copySuccess"));
        e.clearSelection();
      });

      clipboard.on("error", function (e) {
        Toast.error(e.text);
      });
    }
  }, [ref]);

  const btnClass = cn(
    "h-[28px] w-[28px] flex justify-center items-center rounded-md hover:bg-white/[0.3] cursor-pointer text-white/80",
  );

  return (
    <div className="group text-white p-2 gap-2 w-full rounded-md bg-[var(--card-background)] cursor-auto transition-colors duration-75 hover:bg-[#344650]/80">
      <div style={{ gridTemplateColumns: "1fr auto" }} className="grid gap-2">
        <div className="flex flex-1 gap-2 mb-2 items-center justify-between ">
          <div className="w-full rounded">
            <Image
              className="w-full min-h-[6rem] items-center flex !rounded shadow"
              src={data.thumbnail ? data.thumbnail : "/default.jpg"}
            />
          </div>
        </div>
        <div className="h-full flex flex-col gap-1">
          <Tooltip content={added ? t("reset") : t("switch")}>
            <div
              className={btnClass}
              onClick={() => {
                reporter?.sendClkEvent(
                  "clk",
                  "EarthExplorer_Scenarios_switchto",
                  {
                    projectId: data.id,
                    added: !added,
                  },
                );
                setQueryParams({ projectId: added ? undefined : data.id });
              }}
            >
              {loading ? (
                <IconSpin spin size="large" />
              ) : added ? (
                <IconTickCircle size="large" />
              ) : (
                <Icons.Switch className="w-[24px] h-[24px] font-bold" />
              )}
            </div>
          </Tooltip>
          <Tooltip content={t("share")}>
            <div
              ref={ref}
              data-clipboard-text={`${location.origin}?projectId=${data.id}`}
              className={cn(
                btnClass,
                "group-hover:flex hidden animate-fadeIn animate-duration-300",
              )}
            >
              <IconCopy size="large" />
            </div>
          </Tooltip>
          {currentUser.id === data.userId && (
            <div className="group-hover:block hidden animate-fadeIn animate-duration-300">
              <div className={btnClass} onClick={() => setOpen(true)}>
                <IconEdit size="large" />
              </div>
              <Popconfirm title={t("confirm")} onConfirm={onConfirm}>
                <div className={btnClass}>
                  <IconDelete size="large" />
                </div>
              </Popconfirm>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <h2 className="text-sm" title={data.name}>
          {data.name}
        </h2>
        {data.desc.length < 200 ? (
          <div className={`text-xs mx-1`}>{data.desc}</div>
        ) : (
          <ScrollArea className={`h-[100px] text-xs mx-1`}>
            {data.desc}
          </ScrollArea>
        )}
        <div className="text-xs mx-1">
          {t("createDate")}: {moment(data.createDate).format("YYYY-MM-DD")}
        </div>
      </div>
      <SaveOrUpdateModal open={open} onOpenChange={setOpen} data={data} />
    </div>
  );
}

export const ScenarioCardPlaceHolder = () => {
  return (
    <div className="flex flex-col gap-2 p-2 rounded-md   animate-twPulse animate-infinite m-1 bg-[#344650]/90">
      <div className="flex gap-2">
        <div className="rounded-md h-[6rem] bg-slate-200/20 flex-1"></div>
        <div className="rounded-md bg-slate-200/20 h-5 w-5 my-3"></div>
      </div>
      <div className="basis-3/5 flex flex-col gap-2">
        <div className="rounded-md bg-slate-200/20 h-4"></div>
        <div className="rounded-md bg-slate-200/20 h-4 w-4/5"></div>
        <div className="rounded-md bg-slate-200/20 h-2"></div>
        <div className="rounded-md bg-slate-200/20 h-2"></div>
        <div className="rounded-md bg-slate-200/20 h-2"></div>
        <div className="rounded-md bg-slate-200/20 h-2"></div>
        <div className="rounded-md bg-slate-200/20 h-2 w-4/5"></div>
        <div className="rounded-md w-[70%] bg-slate-200/20 h-3"></div>
      </div>
    </div>
  );
};
