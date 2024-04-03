import { IconRefresh } from "@douyinfe/semi-icons";
import { Button, Form, Image, Modal, Spin, Switch } from "@douyinfe/semi-ui";
import { useEffect, useMemo, useState } from "react";

import Icon from "@/components/Icons";
import { useProject } from "@/hooks/use-project";
import useT from "@/hooks/use-t";
import { safeJSONParse } from "@/utils/json";
import { canvasToDataURL } from "@/utils/screenShot";
import { cn } from "@/utils/shadcn";

import styles from "./index.module.scss";

const SaveOrUpdateModal = ({
  data,
  open,
  onOpenChange,
}: {
  data?: API.ProjectConfig;
  open?: boolean;
  onOpenChange?: (val: boolean) => void;
}) => {
  const t = useT("saveData");
  const { create, update } = useProject();
  const [values, setValues] = useState<Partial<API.ProjectConfig> | undefined>({
    ...data,
    privilege: !data?.privilege,
    content: undefined,
    createDate: undefined,
    userId: undefined,
    username: undefined,
    tagNames: [],
  });
  const [loading, setLoading] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);
  const [image, setImage] = useState<string | undefined>(data?.thumbnail);
  const [overlap, setOverlap] = useState(false);

  const refreshImage = () => {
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
  };

  useEffect(() => {
    if (open && !image) {
      refreshImage();
    }
  }, [open]);

  return (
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
              onOpenChange?.(false);
            }}
          >
            <Icon.Close />
          </span>
        </span>
      }
      footer={null}
      onCancel={() => onOpenChange?.(false)}
      hasCancel={false}
      visible={open}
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
                  showClear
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
                <Form.Switch field="privilege" label={t("public")} />
              </div>
              {/* 图像与changeimage按钮 */}
              <div className="text-center flex flex-col gap-2">
                <Spin spinning={imageLoading}>
                  <Image width={200} src={image ?? "/default.jpg"} />
                </Spin>
                <Button
                  className="font-normal"
                  type="primary"
                  onClick={refreshImage}
                  loading={imageLoading}
                  icon={<IconRefresh />}
                >
                  {t("refreshImage")}
                </Button>

                {data && (
                  <div className="flex gap-2 my-2">
                    <span className="font-bold">{t("overwrite")}</span>
                    <Switch checked={overlap} onChange={setOverlap} />
                  </div>
                )}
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
                }}
                theme="solid"
                disabled={imageLoading}
                loading={loading}
                onClick={() => {
                  setLoading(true);
                  (!data ? create : update)(
                    {
                      ...values,
                      privilege: !values.privilege,
                      thumbnail: image,
                    },
                    overlap,
                  )
                    .then(() => {
                      setLoading(false);
                      onOpenChange?.(false);
                    })
                    .catch(() => {
                      setLoading(false);
                    });
                }}
              >
                {data ? t("update") : t("save")}
              </Button>
              <Button
                type="tertiary"
                style={{
                  marginLeft: 10,
                  width: 100,
                  height: 32,
                  fontSize: "14px",
                  lineHeight: "19.6px",
                  fontWeight: 400,
                  border: "1px solid rgba(74, 95, 106, 1)",
                }}
                onClick={() => {
                  onOpenChange?.(false);
                }}
              >
                {t("cancel")}
              </Button>
            </div>
          </div>
        )}
      </Form>
    </Modal>
  );
};

export default SaveOrUpdateModal;
