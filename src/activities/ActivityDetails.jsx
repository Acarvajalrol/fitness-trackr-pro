import { useParams } from "react-router";
import useQuery from "../api/useQuery";
import useMutation from "../api/useMutation";
import { useAuth } from "../auth/AuthContext";

export default function ActivityDetails() {
  const { id } = useParams();
  //   const navigate = useNavigate();
  const { data } = useQuery(`/activities/${id}`, "activities");
  console.log({ id });
  console.log(data);

  const { token } = useAuth();
  const {
    mutate: deleteActivity,
    loading,
    error,
  } = useMutation("DELETE", "/activities/" + id, ["activities"]);

  return (
    <>
      <h3>{data?.name}</h3>
      <p>{data?.description}</p>
      <p>by {data?.creatorName}</p>
      {token && (
        <button
          onClick={() => {
            deleteActivity();
          }}
        >
          {loading ? "Deleting" : error ? error : "Delete"}
        </button>
      )}
    </>
  );
}
