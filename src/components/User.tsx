import { Avatar, Dropdown } from "@douyinfe/semi-ui";
import { useAtom } from "jotai";

import Icons from "@/components/Icons";
import { userAtom } from "@/globals/user";
import { getLoginOutUrl, getLoginUrl, removeToken } from "@/utils/chore";

interface UserProps {
  className?: string;
  icon?: React.ReactNode;
  style?: React.CSSProperties;
}

const User: React.FC<UserProps> = (props) => {
  const { className, icon, style } = props;

  const [currentUser, setCurrentUser] = useAtom(userAtom);
  const login = () => {
    const targeUrl = getLoginUrl();
    window.location.href = targeUrl;
  };

  const logout = () => {
    removeToken();
    setCurrentUser({});
    window.location.href = getLoginOutUrl();
  };

  if (!currentUser.name) {
    return <Icons.User onClick={login} />;
  }

  return (
    <Dropdown
      showTick
      render={
        <Dropdown.Menu>
          <Dropdown.Menu>
            <Dropdown.Item>{currentUser.name}</Dropdown.Item>
            <Dropdown.Item onClick={logout}>LogOut</Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown.Menu>
      }
      position="bottom"
    >
      <div className={className} role={"button"} tabIndex={0}>
        {currentUser?.avatar ? (
          <Avatar src={currentUser?.avatar} alt="avatar" />
        ) : (
          <Icons.User />
        )}
      </div>
    </Dropdown>
  );
};

export default User;
