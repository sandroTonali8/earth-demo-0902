import { Avatar, Dropdown } from "@douyinfe/semi-ui";
import { useAtom } from "jotai";

import Icons from "@/components/Icons";
import { userAtom } from "@/globals/user";
import useT from "@/hooks/use-t";
import { getLoginOutUrl, getLoginUrl, removeToken } from "@/utils/chore";
import { cn } from "@/utils/shadcn";

interface UserProps {
  className?: string;
  icon?: React.ReactNode;
  style?: React.CSSProperties;
}

const User: React.FC<UserProps> = (props) => {
  const { className, icon, style } = props;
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

  if (!currentUser.name) {
    return (
      <div
        className="h-full w-full flex flex-col items-center justify-center"
        onClick={login}
      >
        <Icons.User className="colorSvg" />
        <span className="text-xs transition-all duration-100 ease-in-out">
          Account
        </span>
      </div>
    );
  }

  return (
    <Dropdown
      showTick
      render={
        <Dropdown.Menu>
          <Dropdown.Menu>
            <Dropdown.Item>{currentUser.name}</Dropdown.Item>
            <Dropdown.Item onClick={logout}>{t("logOut")}</Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown.Menu>
      }
      position="right"
    >
      <div
        className={cn(className, "flex flex-col items-center w-full")}
        role={"button"}
        tabIndex={0}
      >
        {currentUser?.avatar ? (
          <Avatar src={currentUser?.avatar} alt="avatar" />
        ) : (
          <Icons.User />
        )}
        <span title={currentUser.name} className="text-xs w-full truncate">
          {currentUser.name}
        </span>
      </div>
    </Dropdown>
  );
};

export default User;
