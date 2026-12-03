import { Button, Modal } from "@mantine/core";
import type { ReactNode } from "react";

interface PopupProps {
    opened: boolean;
    open: () => void;
    close: () => void;
    buttonMessage: string;
    children: ReactNode;
}

function Popup({ open, close, opened, buttonMessage, children }: PopupProps) {
    return (
        <>
            <Modal
                opened={opened}
                onClose={close}
                centered
                size={"auto"}
                withCloseButton={false}
                closeOnClickOutside={true}
                styles={{
                    content: {
                        backgroundColor: "transparent",
                        boxShadow: "none",
                    },
                    body: {
                        padding: 0,
                    },
                }}
            >
                {children}
            </Modal>
            <Button onClick={open}>
                {buttonMessage}
            </Button>
        </>
    );
}

export default Popup;
