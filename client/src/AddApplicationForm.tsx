import { useState } from 'react'
import type { ApplicationStatus } from './application.js'
import { APPLICATION_STATUSES } from './application.js'

export function AddApplicationForm() {
  const [company, setCompany] = useState<string>('')
  const [role, setRole] = useState<string>('')
  const [deadline, setDeadline] = useState<string>('')
  const [status, setStatus] = useState<ApplicationStatus>('Not started')

  return (
    <form>
      <label>
        Company
        <input type="text" value={company} onChange={(event) => setCompany(event.target.value)} />
      </label>
      <label>
        Role
        <input type="text" value={role} onChange={(event) => setRole(event.target.value)} />
      </label>
      <label>
        Deadline
        <input type="date" value={deadline} onChange={(event) => setDeadline(event.target.value)} />
      </label>
      <label>
        Status
        <select value={status} onChange={(event) => setStatus(event.target.value as ApplicationStatus)}>
          {APPLICATION_STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </label>
    </form>
  )
}
