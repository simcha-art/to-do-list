import { Button, Modal } from "@mantine/core";
import type { ReactNode } from "react";

interface PopupProps {
    opened: boolean,
    open: () => void,
    close: () => void,
    children: ReactNode
}

function Popup({open, close, opened, children}: PopupProps) {
    return (
        <>
            <Modal
                opened={opened}
                onClose={close}
                centered
                size={"auto"}
                withCloseButton={false}
                closeOnClickOutside={false}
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
            <Button onClick={open} mt={"xl"}>
                + Add a new group
            </Button>
        </>
    );
}

export default Popup;
