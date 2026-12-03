import { Button, Stack, Text, Title } from "@mantine/core"
import type { Group } from "../../types"
import GenericCard from "../generics/GenericCard"
import { useNavigate } from "react-router-dom"

function GroupCard({item}: {item: Group}) {
    const navigate = useNavigate()
  return (
    <GenericCard>
        <Stack gap={"lg"}>
            <Title>{item.name}</Title>
            <Text>Admin: {item.admin.name}</Text>
            <Text>Number of members: {item.users.length + 1}</Text>
            <Button onClick={() => navigate(`/group-details/${item.id}`)} >Details</Button>
        </Stack>
    </GenericCard>
  )
}

export default GroupCard