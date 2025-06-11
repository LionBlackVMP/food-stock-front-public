import React from "react";
import { Modal, Theme, ThemeProvider } from "@gravity-ui/uikit";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import styles from "./Wrapper.module.scss";
import "@/styles/styles.css";
import { toggleModal as toggleTutorialModal } from "@/redux/slices/modalSlices/tutorialSlice";
import { toggleModal as toggleFeedbackModal } from "@/redux/slices/modalSlices/feedbackSlice";
import { useAppDispatch } from "@/hooks/hooks";
import { Tutorial } from "./Tutorial";
import { Feedback } from "./Feedback/Feedback";
export type WrapperProps = {
  children: React.ReactNode;
};

export const Wrapper: React.FC<WrapperProps> = ({ children }) => {
  const dispatch = useAppDispatch();
  const theme = useSelector((state: RootState) => state.wrapper.theme);
  const { isOpen: isOpenTutorial } = useSelector(
    (state: RootState) => state.tutorial,
  );
  const { isOpen: isOpenFeedback } = useSelector(
    (state: RootState) => state.feedback,
  );

  return (
    <ThemeProvider theme={theme as Theme}>
      <div className={styles.wrapper}>
        <div className={styles.main}>{children}</div>
      </div>
      {isOpenTutorial && (
        <Modal
          open={isOpenTutorial}
          onOpenChange={() => dispatch(toggleTutorialModal(false))}
        >
          <Tutorial />
        </Modal>
      )}

      <Feedback
        open={isOpenFeedback}
        onClose={() => dispatch(toggleFeedbackModal(false))}
      />
    </ThemeProvider>
  );
};
