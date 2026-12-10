
import React, { useEffect, useState } from "react";
import ActivityCalendar from "react-activity-calendar";
import { Row } from "react-bootstrap";

function Github() {
  const [contributions, setContributions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(
      "https://github-contributions-api.jogruber.de/v4/nooraphussain?y=last",
      { cache: "no-store" }
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch contributions");
        }

        return response.json();
      })
      .then((data) => {
        setContributions(data.contributions);
      })
      .catch((error) => {
        console.error("GitHub calendar error:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <Row
      style={{
        justifyContent: "center",
        paddingBottom: "10px",
        color: "white",
      }}
    >
      <h1
        className="project-heading pb-4"
        style={{ paddingBottom: "20px" }}
      >
        Days I <strong className="purple">Code</strong>
      </h1>

      {loading ? (
        <p>Loading GitHub contributions...</p>
      ) : contributions.length > 0 ? (
        <ActivityCalendar
          data={contributions}
          blockSize={15}
          blockMargin={5}
          fontSize={14}
          color="#c084f5"
          labels={{
            totalCount: "{{count}} contributions in the last year",
          }}
        />
      ) : (
        <p>Unable to load GitHub contributions.</p>
      )}
    </Row>
  );
}

export default Github;
