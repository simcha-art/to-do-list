import { useEffect } from "react";
import { useAxios } from "../../hooks/useAxios";
import type { Group } from "../../types";
import CardsList from "../generics/CardsList";
import GroupCard from "./GroupCard";
import { useAtom } from "jotai";
import { groupsAtom } from "../../atoms/GroupsAtom";

function GroupsList() {
    const { loading, error, data, fetchApi } = useAxios<Group[]>();
    const [groups, setGroups] = useAtom(groupsAtom)

    useEffect(() => {
        if (data) {
            setGroups(data)
        }
    }, [data, setGroups])

    useEffect(() => {
        fetchApi("/groups", "GET", {});
    }, []);
    return (
        <CardsList
            title=""
            CardElement={GroupCard}
            dataList={groups ?? []}
            error={error}
            loading={loading}
        />
    );
}

export default GroupsList;
