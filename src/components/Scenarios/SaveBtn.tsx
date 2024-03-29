import { Button, Form, Image, Modal, Spin } from "@douyinfe/semi-ui";
import { useEffect, useMemo, useState } from "react";

import Icon from "@/components/Icons";
import { useProject } from "@/hooks/use-project";
import useT from "@/hooks/use-t";
import { canvasToDataURL } from "@/utils/screenShot";
import { cn } from "@/utils/shadcn";

import styles from "./index.module.scss";

const SaveBtn = ({ data }: { data?: API.ProjectConfig }) => {
  const t = useT("saveData");
  const [isSceSaveOpen, setSceSaveOpen] = useState(false);
  const { create } = useProject();
  const [values, setValues] = useState<Partial<API.ProjectConfig> | undefined>(
    data,
  );
  const [loading, setLoading] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);
  const [image, setImage] = useState<string>();

  useEffect(() => {
    if (isSceSaveOpen) {
      setImageLoading(true);
      canvasToDataURL(document.body, "png", {
        width: 800,
      })
        .then((res) => {
          setImageLoading(false);
          setImage(res);
        })
        .catch(() => {
          setImageLoading(false);
        });
    }
  }, [isSceSaveOpen]);

  return (
    <span>
      {/* 项目保存按钮 */}
      <button
        className="flex w-[95px] h-[28px] bg-primary justify-center items-center rounded-[4px] shadow-sm"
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
        data-html2canvas-ignore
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
        className={styles.sceSaveModal}
      >
        <Form
          layout="horizontal"
          initValues={values}
          onValueChange={setValues}
          wrapperCol={{ span: 19 }}
          labelCol={{ span: 5 }}
          labelPosition="left"
          labelAlign="right"
          className={cn(styles.form, "p-5 h-full")}
        >
          {({ formState, values, formApi }) => (
            <div className="flex flex-col gap-4 w-full h-full">
              <div className="flex flex-1 gap-2 w-full">
                {/* title与description输入框 */}
                <div className="flex-1 flex gap-4 flex-col overflow-hidden">
                  <Form.Input
                    field="name"
                    label={t("title")}
                    placeholder={t("enterTitle")}
                    style={{
                      width: 350,
                      backgroundColor: "#23343D",
                      border: "1px solid #4A5F6A",
                      borderRadius: 4,
                    }}
                  />
                  <Form.TextArea
                    field="desc"
                    label={t("description")}
                    placeholder={t("enterDescription")}
                    rows={10}
                    style={{
                      width: 350,
                      backgroundColor: "#23343D",
                      border: "1px solid #4A5F6A",
                      borderRadius: 4,
                    }}
                  />
                  <Form.Switch field="privilege" label={t("private")} />
                </div>
                {/* 图像与changeimage按钮 */}
                <div className="w-[200px]">
                  <Spin spinning={imageLoading}>
                    <Image
                      width={200}
                      height={130}
                      src={image ?? "/default.jpg"}
                    />
                  </Spin>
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
                  loading={loading || imageLoading}
                  onClick={() => {
                    setLoading(true);
                    create({
                      ...values,
                      thumbnail: image,
                    })
                      .then(() => {
                        setLoading(false);
                        setSceSaveOpen(false);
                      })
                      .catch(() => {
                        setLoading(false);
                      });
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
