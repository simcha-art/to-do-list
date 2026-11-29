import { useAxios } from "../../hooks/useAxios";
import type { Group } from "../../types";
import CardsList from "../generics/CardsList";
import GroupCard from "./GroupCard";

function GroupsList() {
    const { loading, error, data, fetchApi } = useAxios<Group[]>();
    fetchApi("/groups", "GET", {});
    return (
        <CardsList
            title="All groups"
            CardElement={GroupCard}
            dataList={data ?? []}
            error={error}
            loading={loading}
        />
    );
}

export default GroupsList;
