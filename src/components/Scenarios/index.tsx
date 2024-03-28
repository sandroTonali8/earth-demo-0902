import { Avatar, Button, Dropdown, Input, Modal } from "@douyinfe/semi-ui";
import { useAtom } from "jotai";
import { useCallback, useState } from "react";

import Icons from "@/components/Icons";
import { userAtom } from "@/globals/user";
import useT from "@/hooks/use-t";
import { getCaseDatasetDetail, getCaseDetail } from "@/services/search";
import { cn } from "@/utils/shadcn";

import styles from "./index.module.scss";

import SaveBtn from "./SaveBtn";
import ScenariosLi from "./ScenariosLi";
import { exampleList } from "./chore";

interface UserProps {
  className?: string;
  icon?: React.ReactNode;
  style?: React.CSSProperties;
}

const Scenarios: React.FC<UserProps> = (props) => {
  const { className, icon, style } = props;
  const t = useT("scenarios");
  /* 场景保存需要登陆后使用，故需要引入登录状态 */
  const [currentUser, setCurrentUser] = useAtom(userAtom);
  const [currentModelDetail, setCurrentModelDetail] = useState<any>({});
  const [isShowDetail, setShowDetail] = useState(false);
  const [list, setList] = useState(exampleList);

  const toShowDetail = async (id: any, type: any) => {
    if (type === "dataSet") {
      const setDetail = await getCaseDatasetDetail(id);
      setCurrentModelDetail(setDetail);
      setShowDetail(true);
    } else {
      const atomDetail = await getCaseDetail(id);
      setCurrentModelDetail(atomDetail);
      setShowDetail(true);
    }
  };

  return (
    <div className={cn(className, "text-white px-2", styles.scenarios)}>
      <div className="flex w-full justify-between items-center">
        <span className="text-sm">{t("scenarios")}</span>
        {/* 用户登陆后使用的场景相关功能，目前直接设置为开启 */}
        {(currentUser.name || true) && <SaveBtn />}
      </div>
      {!currentUser.name && false ? (
        <div className="w-full h-[14rem] border-b border-gray-700"></div>
      ) : (
        <>
          <Input
            type="search"
            placeholder={t("search")}
            className="my-4 h-8 bg-[#142428BF] border border-gray-200 border-opacity-25"
            onChange={() => {}}
          />
        </>
      )}

      {/* 推荐的场景（官方提供） */}
      <div>
        {!currentUser.name && false && (
          <div className="opacity-60 py-4 text-sm">{t("exampleTitle")}</div>
        )}
        <div className="w-full flex flex-col gap-2">
          {list.map((item, index) => {
            return (
              <ScenariosLi
                type="dataAtom"
                /* showPanel={"cases"} */
                data={item as unknown as API.DataListLiType}
                showDetail={toShowDetail}
                key={`${item.id}-${item.title}-${index}`}
              />
            );
          })}
        </div>
      </div>

      {/* 点击后弹出提示 */}
      <Modal
        footer={null}
        onCancel={() => setShowDetail(false)}
        hasCancel={false}
        visible={isShowDetail}
        className={styles.scenariosDetailModel}
      >
        <h1>{currentModelDetail?.layerName ?? currentModelDetail?.title}</h1>
        <div className="flex items-center text-base font-medium">
          <div className="inline-block w-1 h-4 bg-[rgba(252,76,2,0.8)]" />
          &nbsp;&nbsp;Description
        </div>
        <p className="">{currentModelDetail?.desc}</p>
      </Modal>
    </div>
  );
};

export default Scenarios;
