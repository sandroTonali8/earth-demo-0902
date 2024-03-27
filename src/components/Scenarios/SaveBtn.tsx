import { Form, Modal } from "@douyinfe/semi-ui";
import { useState } from "react";

import Icon from "@/components/Icons";
import useT from "@/hooks/use-t";

import styles from "./index.module.scss";

const SaveBtn = () => {
  const t = useT("saveData");
  const [isSceSaveOpen, setSceSaveOpen] = useState(false);
  return (
    <span>
      {/* 项目保存按钮 */}
      <button
        className="flex w-[95px] h-[28px] bg-[#F05A28] justify-center items-center rounded-[4px] shadow-sm"
        onClick={() => {
          setSceSaveOpen(true);
        }}
      >
        <Icon.ScenariosSaveBtn />
        <span className=" ml-[4px] text-[12px] font-[400]">
          {t("saveData")}
        </span>
      </button>

      {/* 项目保存窗口 */}
      <Modal
        header={
          <span className="m-0 bg-[#23343D] h-[40px] flex justify-between items-center ">
            <span className="ml-[20px] text-[16px] font-[500]">
              {t("saveData")}
            </span>
            <span
              className="mr-[20px] cursor-pointer"
              onClick={() => {
                setSceSaveOpen(false);
              }}
            >
              <Icon.Close />
            </span>
          </span>
        }
        footer={null}
        onCancel={() => setSceSaveOpen(false)}
        hasCancel={false}
        visible={isSceSaveOpen}
        centered
        width={700}
        height={434}
        className={styles.sceSaveModal}
      >
        <Form
          layout="horizontal"
          onValueChange={(values) => console.log(values)}
        >
          {({ formState, values, formApi }) => (
            <div>
              <div className="flex">
                <div>
                  <div className="flex justify-end">
                    <Form.Input
                      field="title"
                      label={t("title")}
                      labelPosition={"left"}
                      style={{ width: 346 }}
                    />
                  </div>
                  <div className="flex justify-end mt-[20px]">
                    <Form.Input
                      field="description"
                      label={t("description")}
                      labelPosition={"left"}
                      style={{ width: 346 }}
                    />
                  </div>
                </div>
                <div>123</div>
              </div>
              <code style={{ marginTop: 24 }}>{JSON.stringify(formState)}</code>
            </div>
          )}
        </Form>
      </Modal>
    </span>
  );
};

export default SaveBtn;
