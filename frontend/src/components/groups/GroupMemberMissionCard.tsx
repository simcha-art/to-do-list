import { Badge, Stack, Text, Title } from "@mantine/core";
import type { Mission } from "../../types";
import GenericCard from "../generics/GenericCard";

function GroupMemberMissionCard({ item }: { item: Mission }) {
    return (
        <GenericCard>
            <Stack gap={"lg"}>
                <Badge color={item.is_finished ? "green" : "orange"}>
                    {item.is_finished ? "finished" : "pending"}
                </Badge>
                <Title order={3}>{item.title}</Title>
                <Text>{item.desc}</Text>
                <Text>To be finished in: {new Date(item.date).toLocaleDateString("he-IL")}</Text>
            </Stack>
        </GenericCard>
    );
}

export default GroupMemberMissionCard;
