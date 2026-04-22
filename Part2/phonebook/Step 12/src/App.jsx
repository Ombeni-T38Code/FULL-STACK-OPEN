import { useState, useEffect } from 'react'
import personService from './services/persons'

/* 🔔 Notification */
const Notification = ({ message, type }) => {
  if (!message) return null

  const style = {
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
    border: '2px solid',
    color: type === 'error' ? 'red' : 'green',
    background: type === 'error' ? '#ffe0e0' : '#e0ffe0',
    borderColor: type === 'error' ? 'red' : 'green'
  }

  return <div style={style}>{message}</div>
}

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [notification, setNotification] = useState(null)
  const [notifType, setNotifType] = useState('success')

  // 🔔 helper
  const showNotification = (message, type = 'success') => {
    console.log(`🔔 [${type.toUpperCase()}]`, message)

    setNotification(message)
    setNotifType(type)

    setTimeout(() => {
      console.log('⏳ Clearing notification')
      setNotification(null)
    }, 3000)
  }

  // 🔄 fetch data
  useEffect(() => {
    console.log('🚀 [GET] Fetching persons from server...')

    personService.getAll()
      .then(data => {
        console.log('📥 [GET SUCCESS] Data received:', data)
        setPersons(data)
      })
      .catch(error => {
        console.error('❌ [GET ERROR]', error)
        showNotification('Failed to load data from server', 'error')
      })
  }, [])

  // ➕ add / update
  const addPerson = (event) => {
    event.preventDefault()

    console.log('🚀 Form submitted')
    console.log('➡️ Name:', newName)
    console.log('➡️ Number:', newNumber)

    const existing = persons.find(
      p => p.name.toLowerCase() === newName.toLowerCase()
    )

    // 🔁 UPDATE FLOW
    if (existing) {
      console.warn('⚠️ Person already exists:', existing)

      const confirmUpdate = window.confirm(
        `${newName} already exists. Replace number?`
      )

      console.log('❓ Update confirmed:', confirmUpdate)

      if (!confirmUpdate) {
        console.log('❌ Update cancelled by user')
        return
      }

      const updatedPerson = {
        ...existing,
        number: newNumber
      }

      console.log('📤 [PUT] Sending update:', updatedPerson)

      personService.update(existing.id, updatedPerson)
        .then(returned => {
          console.log('📥 [PUT SUCCESS]', returned)

          setPersons(persons.map(p =>
            p.id !== existing.id ? p : returned
          ))

          showNotification(`Updated ${returned.name}`)
        })
        .catch(error => {
          console.error('❌ [PUT ERROR]', error)

          showNotification(
            `Information of ${newName} has already been removed from server`,
            'error'
          )

          // remove stale data
          const filtered = persons.filter(p => p.id !== existing.id)
          setPersons(filtered)

          console.log('🧹 Removed stale person from UI:', existing.id)
        })

      setNewName('')
      setNewNumber('')
      return
    }

    // ➕ CREATE FLOW
    const newPerson = {
      name: newName,
      number: newNumber,
      id: persons.length + 1
    }

    console.log('📤 [POST] Creating person:', newPerson)

    personService.create(newPerson)
      .then(returned => {
        console.log('📥 [POST SUCCESS]', returned)

        const updated = persons.concat(returned)
        setPersons(updated)

        showNotification(`Added ${returned.name}`)
      })
      .catch(error => {
        console.error('❌ [POST ERROR]', error)
        showNotification('Failed to add person', 'error')
      })

    setNewName('')
    setNewNumber('')
  }

  // 🗑️ delete
  const deletePerson = (id, name) => {
    console.log('🗑️ Delete clicked for:', name)

    const confirmDelete = window.confirm(`Delete ${name}?`)
    console.log('❓ Delete confirmed:', confirmDelete)

    if (!confirmDelete) return

    console.log('📤 [DELETE] Sending request for id:', id)

    personService.remove(id)
      .then(() => {
        console.log('📥 [DELETE SUCCESS]', id)

        const updated = persons.filter(p => p.id !== id)
        setPersons(updated)

        showNotification(`Deleted ${name}`)
      })
      .catch(error => {
        console.error('❌ [DELETE ERROR]', error)

        showNotification(
          `${name} was already removed from server`,
          'error'
        )

        const filtered = persons.filter(p => p.id !== id)
        setPersons(filtered)

        console.log('🧹 Cleaned UI after failed delete')
      })
  }

  // 🔍 filter
  const personsToShow = persons.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  console.log('👥 Rendering persons:', personsToShow)

  return (
    <div>
      <h2>Phonebook</h2>

      <Notification message={notification} type={notifType} />

      <div>
        filter shown with:
        <input
          value={searchTerm}
          onChange={e => {
            console.log('🔍 Search:', e.target.value)
            setSearchTerm(e.target.value)
          }}
        />
      </div>

      <h3>Add a new</h3>

      <form onSubmit={addPerson}>
        <div>
          name:
          <input
            value={newName}
            onChange={e => {
              console.log('✏️ Name input:', e.target.value)
              setNewName(e.target.value)
            }}
          />
        </div>
        <div>
          number:
          <input
            value={newNumber}
            onChange={e => {
              console.log('📞 Number input:', e.target.value)
              setNewNumber(e.target.value)
            }}
          />
        </div>
        <button type="submit">add</button>
      </form>

      <h3>Numbers</h3>

      <div>
        {personsToShow.map(person => (
          <div key={person.id}>
            {person.name} {person.number}
            <button onClick={() => deletePerson(person.id, person.name)}>
              delete
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App