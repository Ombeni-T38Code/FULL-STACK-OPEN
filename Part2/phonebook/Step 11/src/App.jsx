import { useState, useEffect } from 'react'
import personService from './services/persons'

/* 🔔 Notification */
const Notification = ({ message }) => {
  if (!message) return null

  return (
    <div style={{
      color: 'green',
      background: '#e0ffe0',
      border: '2px solid green',
      padding: 10,
      marginBottom: 10,
      borderRadius: 5
    }}>
      {message}
    </div>
  )
}

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [notification, setNotification] = useState(null)

  // 🔔 notification helper
  const showNotification = (message) => {
    console.log(' Notification:', message)
    setNotification(message)

    setTimeout(() => {
      console.log(' Clearing notification')
      setNotification(null)
    }, 3000)
  }

  // 🔄 fetch
  useEffect(() => {
    console.log(' App loaded → fetching persons')

    personService.getAll().then(data => {
      console.log(' Persons loaded:', data)
      setPersons(data)
    })
  }, [])

  // ✏️ inputs
  const handleNameChange = (e) => {
    console.log(' Name input:', e.target.value)
    setNewName(e.target.value)
  }

  const handleNumberChange = (e) => {
    console.log(' Number input:', e.target.value)
    setNewNumber(e.target.value)
  }

  const handleSearchChange = (e) => {
    console.log(' Search input:', e.target.value)
    setSearchTerm(e.target.value)
  }

  // ➕ add/update
  const addPerson = (event) => {
    event.preventDefault()

    console.log(' Submit clicked')
    console.log(' Name:', newName)
    console.log(' Number:', newNumber)

    const existing = persons.find(
      p => p.name.toLowerCase() === newName.toLowerCase()
    )

    // 🔁 UPDATE FLOW
    if (existing) {
      console.warn(' Person exists:', existing)

      const confirmUpdate = window.confirm(
        `${newName} already exists. Replace number?`
      )

      console.log(' Update confirmed:', confirmUpdate)

      if (!confirmUpdate) return

      const updatedPerson = {
        ...existing,
        number: newNumber
      }

      console.log(' Sending update:', updatedPerson)

      personService.update(existing.id, updatedPerson)
        .then(returned => {
          console.log(' Updated from server:', returned)

          setPersons(persons.map(p =>
            p.id !== existing.id ? p : returned
          ))

          showNotification(`Updated ${returned.name}`)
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

    console.log(' Creating new person:', newPerson)

    personService.create(newPerson)
      .then(returned => {
        console.log(' Created:', returned)

        setPersons(persons.concat(returned))
        showNotification(`Added ${returned.name}`)
      })

    setNewName('')
    setNewNumber('')
  }

  // 🗑️ delete
  const deletePerson = (id, name) => {
    console.log(' Delete clicked:', name)

    const confirmDelete = window.confirm(`Delete ${name}?`)
    console.log(' Delete confirmed:', confirmDelete)

    if (!confirmDelete) return

    personService.remove(id)
      .then(() => {
        console.log(' Deleted successfully:', name)

        setPersons(persons.filter(p => p.id !== id))
        showNotification(`Deleted ${name}`)
      })
  }

  // 🔍 filter
  const personsToShow = persons.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  console.log(' Rendering persons:', personsToShow)

  return (
    <div>
      <h2>Phonebook</h2>

      <Notification message={notification} />

      <div>
        filter shown with:
        <input value={searchTerm} onChange={handleSearchChange} />
      </div>

      <h3>Add a new</h3>

      <form onSubmit={addPerson}>
        <div>
          name:
          <input value={newName} onChange={handleNameChange} />
        </div>
        <div>
          number:
          <input value={newNumber} onChange={handleNumberChange} />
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