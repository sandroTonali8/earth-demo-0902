import { Button, Form, Image, Modal } from "@douyinfe/semi-ui";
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
          style={{
            fontSize: "14px",
            lineHeight: "19.6px",
            fontWeight: 400,
            color: "rgba(255, 255, 255, 1)",
          }}
        >
          {({ formState, values, formApi }) => (
            <div>
              <div className="flex mt-[30px]">
                {/* title与description输入框 */}
                <div className="w-[480px]">
                  <div className="flex justify-end">
                    <Form.Input
                      field="title"
                      label={
                        <span className=" font-[400] text-[14px] text-white text-opacity-[60%]">
                          {t("title")}
                        </span>
                      }
                      labelPosition={"left"}
                      placeholder={t("enterTitle")}
                      style={{
                        width: 346,
                        height: 32,
                        backgroundColor: "#23343D",
                        border: "1px solid #4A5F6A",
                        borderRadius: 4,
                      }}
                    />
                  </div>
                  <div className="flex justify-end mt-[20px]">
                    <Form.Input
                      field="description"
                      label={
                        <span className=" font-[400] text-[14px] text-white text-opacity-[60%]">
                          {t("description")}
                        </span>
                      }
                      labelPosition={"left"}
                      placeholder={t("enterDescription")}
                      style={{
                        width: 346,
                        height: 240,
                        backgroundColor: "#23343D",
                        border: "1px solid #4A5F6A",
                        borderRadius: 4,
                      }}
                    />
                  </div>
                </div>
                {/* 图像与changeimage按钮 */}
                <div className="w-[200px]">
                  <Image width={200} height={130} />
                  <div className="flex justify-center">
                    <Button
                      style={{
                        marginTop: 10,
                        width: 134,
                        height: 32,
                        fontSize: "14px",
                        lineHeight: "19.6px",
                        fontWeight: 400,
                        color: "rgba(255, 255, 255, 1)",
                        backgroundColor: "rgba(52, 70, 80, 1)",
                        border: "1px solid rgba(74, 95, 106, 1)",
                      }}
                    >
                      {t("changeImage")}
                    </Button>
                  </div>
                </div>
              </div>
              {/* save与cancel按钮 */}
              <div className="flex ml-[100px] mt-[18px]">
                <Button
                  htmlType="submit"
                  style={{
                    width: 100,
                    height: 32,
                    fontSize: "14px",
                    lineHeight: "19.6px",
                    fontWeight: 400,
                    color: "rgba(255, 255, 255, 1)",
                    backgroundColor: "rgba(242, 91, 40, 1)",
                  }}
                >
                  {t("save")}
                </Button>
                <Button
                  style={{
                    marginLeft: 10,
                    width: 100,
                    height: 32,
                    fontSize: "14px",
                    lineHeight: "19.6px",
                    fontWeight: 400,
                    color: "rgba(255, 255, 255, 1)",
                    backgroundColor: "rgba(52, 70, 80, 1)",
                    border: "1px solid rgba(74, 95, 106, 1)",
                  }}
                  onClick={() => {
                    setSceSaveOpen(false);
                  }}
                >
                  {t("cancel")}
                </Button>
              </div>
            </div>
          )}
        </Form>
      </Modal>
    </span>
  );
};

export default SaveBtn;
