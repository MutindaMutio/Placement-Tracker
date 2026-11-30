import { useState } from 'react'
import type { ApplicationStatus, Application } from './application.js'
import { APPLICATION_STATUSES } from './application.js'

type AddApplicationFormProps = {
  onAdd: (application: Omit<Application, 'id'>) => void
}

export function AddApplicationForm({ onAdd }: AddApplicationFormProps) {
  const [company, setCompany] = useState<string>('')
  const [role, setRole] = useState<string>('')
  const [deadline, setDeadline] = useState<string>('')
  const [status, setStatus] = useState<ApplicationStatus>('Not started')

  return (
    <form onSubmit={(event) => {
      event.preventDefault()
      onAdd({ company, role, deadline, status })
      setCompany('')
      setRole('')
      setDeadline('')
      setStatus('Not started')
    }}>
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
      <button type="submit">Add application</button>
    </form>
  )
}
