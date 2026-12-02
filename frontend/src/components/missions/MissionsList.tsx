import { useAtom, useAtomValue } from "jotai";
import { missionsAtom } from "../../atoms/MissionsAtom";
import MissionCard from "./MissionCard";
import { useAxios } from "../../hooks/useAxios";
import { useEffect } from "react";
import type { Mission } from "../../types";
import CardsList from "../generics/CardsList";
import { UserAtom } from "../../atoms/UserAtom";

function MissionsList() {
    const [missionsList, setMissions] = useAtom(missionsAtom);
    const user = useAtomValue(UserAtom)
    const { loading, error, fetchApi } = useAxios<Mission[]>();

    useEffect(() => {
        if (user.id) {
            fetchApi(`/missions?user_id=${user.id}`, "GET", {})
            .then(data => {
                if (data) {
                    setMissions(data)
                }
            })
        }
    }, [user.id]);

    return (
        <CardsList CardElement={MissionCard} dataList={missionsList} error={error} loading={loading} title="Missions List"/>
    );
}

export default MissionsList;
