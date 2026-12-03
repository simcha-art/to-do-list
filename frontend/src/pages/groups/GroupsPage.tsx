import { Title } from "@mantine/core";
import GroupsList from "../../components/groups/GroupsList";
import NewGroup from "../../components/groups/NewGroup";
import { useDisclosure } from "@mantine/hooks";
import Popup from "../../components/generics/Popup";

function GroupsPage() {
    const [opened, { open, close }] = useDisclosure(false);
    return (
        <>
            <Title order={2} mt={"lg"} mb={"lg"} size={"40"}>
                All Groups
            </Title>
            <Popup close={close} open={open} opened={opened} buttonMessage="+ Add New Group">
                <NewGroup onCancel={close} />
            </Popup>
            <GroupsList />
        </>
    );
}

export default GroupsPage;
