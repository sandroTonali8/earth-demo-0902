import useUrlState from "@ahooksjs/use-url-state";
import {
  IconDelete,
  IconEdit,
  IconSpin,
  IconTickCircle,
} from "@douyinfe/semi-icons";
import { Image, Popconfirm } from "@douyinfe/semi-ui";
import { useAtom } from "jotai";
import moment from "moment";
import { useState } from "react";

import { eventEmitter } from "@/event";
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
  const [open, setOpen] = useState(false);

  const onConfirm = async () => {
    if (data.id) {
      await deleteProject(data.id);
      eventEmitter.emit("refresh_projectList");
    }
  };

  const btnClass = cn(
    "h-[28px] w-[28px] flex justify-center items-center rounded-md hover:bg-white/[0.3] cursor-pointer text-white/80",
  );

  return (
    <div className="text-white p-2 gap-2 w-full rounded-md bg-[var(--card-background)] cursor-auto transition-colors duration-75 hover:bg-[#344650]/80">
      <div style={{ gridTemplateColumns: "1fr auto" }} className="grid gap-2">
        <div className="flex flex-1 gap-2 mb-2 items-center justify-between ">
          <div className="w-full rounded">
            <Image
              className="w-full min-h-[6rem] items-center flex !rounded shadow"
              src={data.thumbnail ? data.thumbnail : "/default.jpg"}
            />
          </div>
        </div>
        <div className="h-full flex flex-col justify-center gap-2 pb-3.5">
          <Tooltip content={added ? t("reset") : t("switch")}>
            <div
              className={btnClass}
              onClick={() =>
                setQueryParams({ projectId: added ? undefined : data.id })
              }
            >
              {loading ? (
                <IconSpin spin size="large" />
              ) : added ? (
                // <IconCheckboxIndeterminate className="text-rose-600" />
                <IconTickCircle size="large" />
              ) : (
                <Icons.Switch className="w-[24px] h-[24px] font-bold" />
              )}
            </div>
          </Tooltip>
          {currentUser.id === data.userId && (
            <div>
              <Popconfirm title={t("confirm")} onConfirm={onConfirm}>
                <div className={btnClass}>
                  <IconDelete size="large" />
                </div>
              </Popconfirm>
              <div className={btnClass} onClick={() => setOpen(true)}>
                <IconEdit size="large" />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <h2 className="line-clamp-1" title={data.name}>
          {data.name}
        </h2>
        <div className="line-clamp-3 text-xs mx-1" title={data.desc}>
          {data.desc}
        </div>
        <div className="text-xs mx-1">
          {t("createDate")}: {moment(data.createDate).format("YYYY-MM-DD")}
        </div>
      </div>
      <SaveOrUpdateModal open={open} onOpenChange={setOpen} data={data} />
    </div>
  );
}
