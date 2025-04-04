import React from "react";
import { Modal, Theme, ThemeProvider } from "@gravity-ui/uikit";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import styles from "./Wrapper.module.scss";
import "@/styles/styles.css";
import { toggleTutorial } from "@/redux/slices/tutorialSlice";
import { useAppDispatch } from "@/hooks/hooks";
import { Tutorial } from "./Main/Unit/Tutorial";

export type WrapperProps = {
  children: React.ReactNode;
};

export const Wrapper: React.FC<WrapperProps> = ({ children }) => {
  const dispatch = useAppDispatch();
  const theme = useSelector((state: RootState) => state.wrapper.theme);
  const { isOpen } = useSelector((state: RootState) => state.tutorial);
  return (
    <ThemeProvider theme={theme as Theme}>
      <div className={styles.wrapper}>
        <div className={styles.main}>{children}</div>
      </div>
      {isOpen && (
        <Modal
          open={isOpen}
          onOpenChange={() => dispatch(toggleTutorial(false))}
        >
          <Tutorial />
        </Modal>
      )}
    </ThemeProvider>
  );
};
