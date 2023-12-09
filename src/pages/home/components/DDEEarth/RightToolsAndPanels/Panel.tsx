import clsx from "clsx";

import Icons from "@/components/Icons";
import useT from "@/hooks/use-t";

import styles from "./index.module.scss";

export type PanelProps = {
  open?: boolean;
  title?: React.ReactNode;
  className?: string;
  onClose?: () => void;
  style?: React.CSSProperties;
  children?: React.ReactNode;
};

const Panel: React.FC<PanelProps> = ({
  open,
  children,
  title,
  className,
  style,
  onClose,
}) => {
  const t = useT("control");

  return (
    <div
      className={clsx(styles["home-panel"], className, !open && "!hidden")}
      style={style}
    >
      <div className={styles["home-panel-header"]}>
        <div className={styles["home-panel-title"]}>{title}</div>
        {onClose && (
          <span
            className={styles["home-panel-closebtn"]}
            title={t('close')}
            onClick={onClose}
          >
            <Icons.Close />
          </span>
        )}
      </div>
      {children}
    </div>
  );
};

export default Panel;
