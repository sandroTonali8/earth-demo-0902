import { Avatar, Button, Dropdown, Input, Modal } from "@douyinfe/semi-ui";
import { useAtom } from "jotai";
import { debounce } from "lodash";
import { useCallback, useState } from "react";

import Icons from "@/components/Icons";
import { reporterAtom } from "@/globals/reporter";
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
  const [reporter] = useAtom(reporterAtom);

  const login = () => {
    const targeUrl = getLoginUrl();
    reporter?.sendClkEvent("clk", "EarthExplorer_user_login");
    window.location.href = targeUrl;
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
      <span className="text-sm">{t("tipTitle")}</span>
      <span className="text-xs opacity-50">{t("tipText")}</span>
      <Button
        type="primary"
        onClick={login}
        style={{ marginTop: "0.8rem", marginBottom: "2rem" }}
      >
        {t("login")}
      </Button>
    </div>
  );
};

const User: React.FC<UserProps> = (props) => {
  const { className, icon, style } = props;
  const t = useT("user");
  const [currentUser, setCurrentUser] = useAtom(userAtom);
  const [currentModelDetail, setCurrentModelDetail] = useState<any>({});
  const [isShowDetail, setShowDetail] = useState(false);
  const [list, setList] = useState(exampleList);
  const [expand, setExpand] = useState(false);
  const [reporter] = useAtom(reporterAtom);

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

  const inputChange = debounce((value: any) => {
    setList(exampleList.filter((item) => item.title.includes(value)));
  }, 400);

  const logout = () => {
    removeToken();
    setCurrentUser({});
    reporter?.sendClkEvent("clk", "EarthExplorer_user_logout");
    const logoutUrl = getLoginOutUrl();
    window.location.href = logoutUrl;
  };

  return (
    <div className={cn(className, "text-white px-2", styles.user)}>
      <div className="flex w-full justify-between items-center">
        <span className="text-sm">{t("account")}</span>
        {currentUser.name && (
          <Dropdown
            showTick
            trigger={"click"}
            onVisibleChange={() => setExpand(!expand)}
            render={
              <Dropdown.Menu>
                <Dropdown.Menu>
                  <Dropdown.Item
                    onClick={logout}
                    className="flex items-center gap-1 "
                  >
                    <Icons.Logout /> <span>{t("logOut")}</span>{" "}
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown.Menu>
            }
            position="bottomLeft"
          >
            <div
              className={cn(className, "flex gap-1 items-center justify-end")}
              role={"button"}
              tabIndex={0}
            >
              {currentUser?.avatar ? (
                <Avatar src={currentUser?.avatar} alt="avatar" />
              ) : (
                <Icons.UserLogin />
              )}
              <span title={currentUser.name} className="text-xs truncate">
                {currentUser.name}
              </span>
              <Icons.ExpandBtn
                className={cn(
                  "transition-all",
                  expand ? styles.rotateIcon : styles.normalIcon,
                )}
              />
            </div>
          </Dropdown>
        )}
      </div>

      {!currentUser.name ? (
        <div className="w-full h-[14rem] border-b border-gray-700">
          <UserMoudle />
        </div>
      ) : (
        <>
          <Input
            type="search"
            placeholder={t("search")}
            className="my-4 h-8 bg-[#142428BF] border border-gray-200 border-opacity-25"
            onChange={inputChange}
          />
        </>
      )}

      <div>
        {!currentUser.name && (
          <div className="opacity-60 py-4 text-sm">{t("exampleTitle")}</div>
        )}
        <div className="w-full flex flex-col gap-2">
          {list.map((item, index) => {
            return (
              <AtomLi
                type="dataAtom"
                showPanel={"user"}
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
