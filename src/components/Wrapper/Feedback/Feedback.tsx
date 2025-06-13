import { useAppDispatch } from "@/hooks/hooks";
import { RootState } from "@/redux/store";
import { Loader, Modal } from "@gravity-ui/uikit";
import { FC, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { toggleModal } from "@/redux/slices/modalSlices/feedbackSlice";

export const Feedback: FC = () => {
  const dispatch = useAppDispatch();
  const { isOpen } = useSelector((state: RootState) => state.feedback);
  const [formLoading, setFormLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setFormLoading(true);
      const callbackName = "externalFormStarterCallback";

      (window as any)[callbackName] = (handler: any) => {
        const el = document.getElementById("formHolder");
        if (el) handler.bind(el);
        setFormLoading(false);
      };

      const script = document.createElement("script");
      script.type = "text/javascript";
      script.async = true;
      script.src = `https://pyrus.com/js/externalformstarter?jsonp=${callbackName}&id=2315125`;

      document.head.appendChild(script);

      return () => {
        document.head.removeChild(script);
        delete (window as any)[callbackName];
      };
    }
  }, [isOpen]);

  return (
    <Modal open={isOpen} onOpenChange={() => dispatch(toggleModal(false))}>
      {formLoading && (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <Loader size="l" />
        </div>
      )}

      <div id="formHolder" data-width="720px" />
    </Modal>
  );
};
