import { Button, Modal } from "@douyinfe/semi-ui";
import { useState } from "react";

import useT from "@/hooks/use-t";

export default function SaveProject() {
  const t = useT("saveData");
  const [show, setShow] = useState(false);

  return (
    <>
      <Modal title={t("saveData")} visible={show}></Modal>
      <Button onClick={() => setShow(true)}>{t("saveData")}</Button>
    </>
  );
}
