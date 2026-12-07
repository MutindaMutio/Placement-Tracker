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
  const [error, setError] = useState<string>('')

  return (
    <form onSubmit={(event) => {
      event.preventDefault()
      if (company.trim() === '') {
        setError('Enter a company name.')
        return
      }
      if (role.trim() === '') {
        setError('Enter a role.')
        return
      }
      onAdd({ company: company.trim(), role: role.trim(), deadline, status })
      setCompany('')
      setRole('')
      setDeadline('')
      setStatus('Not started')
      setError('')
    }}>
      <label>
        Company
        <input type="text" value={company} onChange={(event) => setCompany(event.target.value)} required />
      </label>
      <label>
        Role
        <input type="text" value={role} onChange={(event) => setRole(event.target.value)} required />
      </label>
      <label>
        Deadline
        <input type="date" value={deadline} onChange={(event) => setDeadline(event.target.value)} required />
      </label>
      <label>
        Status
        <select value={status} onChange={(event) => setStatus(event.target.value as ApplicationStatus)}>
          {APPLICATION_STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </label>
      {error && <p>{error}</p>}
      <button type="submit">Add application</button>
    </form>
  )
}
