import { useParams } from "react-router-dom";
import GenericCard from "../generics/GenericCard";
import { Alert, Loader, Table, Title, type TableData } from "@mantine/core";
import { useAxios } from "../../hooks/useAxios";
import { type Group } from "../../types";
import { useEffect, useState } from "react";

function GroupDetailedCard() {
    const [group, setGroup] = useState<Group>()
    const { id } = useParams();
    const {loading, fetchApi} = useAxios<Group>()
    useEffect(() => {
        fetchApi(`/groups/${id}`, "GET", {})
        .then(g => {
            setGroup(g)
        })

    }, [id])
    if (loading) {
        return <Loader />
    }
    else if (!group)
        return <Alert color="red">Ooop's, we couldn't find the group</Alert>;
    const members = [group?.admin, ...group.users];
    const tableData: TableData = {
        caption: "Groups members",
        head: ["Name", "Email", "Role"],
        body: members.map((m) => [m.name, m.email, m.role]),
    };

    return (
        <GenericCard>
            <Title order={2}>{group.name}</Title>
            <Table.ScrollContainer minWidth={500}>
                <Table
                    data={tableData}
                    captionSide="top"
                    striped={"odd"}
                    verticalSpacing={"md"}
                    horizontalSpacing={"lg"}
                    styles={{
                        table: {
                            borderCollapse: "separate",
                            borderSpacing: "0 2px",
                        },
                        thead: {
                            backgroundColor: "#e9edf5",
                        },
                        th: {
                            textAlign: "center",
                            color: "#49566b",
                            fontWeight: 700,
                            padding: "16px",
                        },
                        td: {
                            textAlign: "center",
                            color: "#49566b",
                            padding: "16px",
                        },
                        tr: {
                            transition: "background-color 150ms ease",
                        }
                    }}
                />
            </Table.ScrollContainer>
        </GenericCard>
                
    );
}

export default GroupDetailedCard;
