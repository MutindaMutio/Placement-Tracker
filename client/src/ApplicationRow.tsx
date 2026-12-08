import type { Application, ApplicationStatus } from "./application.js";
import { APPLICATION_STATUSES } from "./application.js";
import { getUrgency } from "./urgency.js";
import { useState } from "react";

type ApplicationRowProps = {
  application: Application;
  today: string;
  onStatusChange: (status: ApplicationStatus) => void;
  onDelete: () => void;
};

export function ApplicationRow({ application, today, onStatusChange, onDelete }: ApplicationRowProps) {
  const urgency = getUrgency(application, today);
  const [confirming, setConfirming] = useState<boolean>(false);
  return (
    <div className="application-row">
      <select className="status-pill" value={application.status} onChange={(event) => onStatusChange(event.target.value as ApplicationStatus)}>
        {APPLICATION_STATUSES.map((status) => (
          <option key={status} value={status}>{status}</option>
        ))}
      </select>
      <p>{application.company}, {application.role}</p>
      <p className="deadline" data-urgency={urgency}>{application.deadline}</p>
      <div className="row-buttons">
        <button onClick={() => setConfirming(true)}>Delete</button>
        {confirming && <button onClick={onDelete}>Confirm delete</button>}
        {confirming && <button onClick={() => setConfirming(false)}>Cancel</button>}
      </div>
    </div>
  );
}
