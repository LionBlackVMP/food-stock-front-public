import { Loader, Modal } from "@gravity-ui/uikit";
import { FC, useEffect, useState } from "react";

interface FeedbackProps {
  open: boolean;
  onClose: () => void;
}

export const Feedback: FC<FeedbackProps> = ({ open, onClose }) => {
  const [formLoading, setFormLoading] = useState(false);

  useEffect(() => {
    if (open) {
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
  }, [open]);

  return (
    <Modal open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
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
