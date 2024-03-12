import { Avatar, Button, Dropdown, Modal } from "@douyinfe/semi-ui";
import { useAtom } from "jotai";
import { useCallback, useState } from "react";

import Icons from "@/components/Icons";
import { userAtom } from "@/globals/user";
import useT from "@/hooks/use-t";
import { getCaseDatasetDetail, getCaseDetail } from "@/services/search";
import { getLoginOutUrl, getLoginUrl, removeToken } from "@/utils/chore";
import { cn } from "@/utils/shadcn";

import styles from "./index.module.scss";

import AtomLi from "../SubjectTool/AtomLi";
import { exampleList } from "./chore";

interface UserProps {
  className?: string;
  icon?: React.ReactNode;
  style?: React.CSSProperties;
}

const UserMoudle = () => {
  const t = useT("user");

  const [currentUser, setCurrentUser] = useAtom(userAtom);

  const login = () => {
    const targeUrl = getLoginUrl();
    window.location.href = targeUrl;
  };

  const logout = () => {
    removeToken();
    setCurrentUser({});
    const logoutUrl = getLoginOutUrl();
    window.location.href = logoutUrl;
  };

  return (
    <div
      className={cn(
        styles.userMoudle,
        "h-full w-full flex flex-col gap-2 items-center justify-center",
      )}
    >
      {currentUser?.avatar ? (
        <Avatar src={currentUser?.avatar} alt="avatar" />
      ) : (
        <Icons.BigUser />
      )}
      {currentUser.name ? (
        <>
          <span
            title={currentUser.name}
            className="text-xs text-center w-full truncate"
          >
            {currentUser.name}
          </span>
          <Button
            type="primary"
            onClick={logout}
            style={{ marginTop: "0.8rem", marginBottom: "2rem" }}
          >
            {t("logOut")}
          </Button>
        </>
      ) : (
        <>
          <span className="text-sm">{t("tipTitle")}</span>
          <span className="text-xs opacity-50">{t("tipText")}</span>
          <Button
            type="primary"
            onClick={login}
            style={{ marginTop: "0.8rem", marginBottom: "2rem" }}
          >
            {t("login")}
          </Button>
        </>
      )}
    </div>
  );
};

const User: React.FC<UserProps> = (props) => {
  const { className, icon, style } = props;
  const t = useT("user");
  const [currentModelDetail, setCurrentModelDetail] = useState<any>({});
  const [isShowDetail, setShowDetail] = useState(false);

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
    <div className={cn(className, "text-white px-2")}>
      <div className="text-sm">{t("account")}</div>
      <div className="w-full h-[14rem] border-b border-gray-700">
        <UserMoudle />
      </div>
      <div>
        <div className="opacity-60 py-4 text-sm">{t("exampleTitle")}</div>
        <div className="w-full flex flex-col gap-2">
          {exampleList.map((item, index) => {
            return (
              <AtomLi
                type="dataAtom"
                showPanel={"cases"}
                data={item as unknown as API.DataListLiType}
                showDetail={toShowDetail}
                key={`${item.id}-${item.title}-${index}`}
              />
            );
          })}
        </div>
      </div>

      <Modal
        footer={null}
        onCancel={() => setShowDetail(false)}
        hasCancel={false}
        visible={isShowDetail}
        className={styles.caseDetailModel}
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

export default User;
