import { useState, useEffect } from 'react'
import personService from './services/persons'

/* 🔍 Filter */
const Filter = ({ searchTerm, handleSearchChange }) => (
  <div>
    filter shown with:
    <input value={searchTerm} onChange={handleSearchChange} />
  </div>
)

/* ➕ Form */
const PersonForm = ({
  addPerson,
  newName,
  handleNameChange,
  newNumber,
  handleNumberChange
}) => (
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
)

/* 👤 Person */
const Person = ({ person, handleDelete }) => (
  <div>
    {person.name} {person.number}
    <button onClick={() => handleDelete(person.id, person.name)}>
      delete
    </button>
  </div>
)

/* 📋 List */
const Persons = ({ persons, handleDelete }) => (
  <div>
    {persons.map(person => (
      <Person 
        key={person.id} 
        person={person} 
        handleDelete={handleDelete}
      />
    ))}
  </div>
)

/* 🧠 App */
const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [searchTerm, setSearchTerm] = useState('')

  // 🔄 Fetch
  useEffect(() => {
    console.log(' Fetching persons...')
    personService.getAll().then(data => {
      console.log(' Loaded:', data)
      setPersons(data)
    })
  }, [])

  const handleNameChange = (e) => {
    console.log(' Name:', e.target.value)
    setNewName(e.target.value)
  }

  const handleNumberChange = (e) => {
    console.log(' Number:', e.target.value)
    setNewNumber(e.target.value)
  }

  const handleSearchChange = (e) => {
    console.log(' Search:', e.target.value)
    setSearchTerm(e.target.value)
  }

  // 🔥 ADD OR UPDATE
  const addPerson = (event) => {
    event.preventDefault()

    console.log(' Submit clicked')

    const existingPerson = persons.find(
      p => p.name.toLowerCase() === newName.toLowerCase()
    )

    // ✅ UPDATE FLOW
    if (existingPerson) {
      console.warn(' Person exists:', existingPerson)

      const confirmUpdate = window.confirm(
        `${newName} is already added, replace the number?`
      )

      console.log(' Confirm update:', confirmUpdate)

      if (!confirmUpdate) return

      const updatedPerson = {
        ...existingPerson,
        number: newNumber
      }

      console.log(' Updating:', updatedPerson)

      personService
        .update(existingPerson.id, updatedPerson)
        .then(returned => {
          console.log(' Updated:', returned)

          const updatedList = persons.map(p =>
            p.id !== existingPerson.id ? p : returned
          )

          setPersons(updatedList)
          console.log(' Updated state:', updatedList)
        })
        .catch(error => {
          console.error(' Update failed:', error)
        })

      setNewName('')
      setNewNumber('')
      return
    }

    // ✅ CREATE FLOW
    const newPerson = {
      name: newName,
      number: newNumber,
      id: persons.length + 1
    }

    console.log(' Creating:', newPerson)

    personService
      .create(newPerson)
      .then(returned => {
        console.log(' Created:', returned)

        const updated = persons.concat(returned)
        setPersons(updated)

        console.log(' Updated state:', updated)
      })
      .catch(error => {
        console.error(' Create failed:', error)
      })

    setNewName('')
    setNewNumber('')
  }

  // 🗑️ DELETE
  const deletePerson = (id, name) => {
    console.log(' Delete:', name)

    const confirmDelete = window.confirm(`Delete ${name}?`)
    console.log(' Confirm delete:', confirmDelete)

    if (!confirmDelete) return

    personService
      .remove(id)
      .then(() => {
        console.log(' Deleted')

        const updated = persons.filter(p => p.id !== id)
        setPersons(updated)

        console.log(' Updated state:', updated)
      })
      .catch(error => {
        console.error(' Delete failed:', error)
      })
  }

  // 🔍 FILTER
  const personsToShow = persons.filter(person =>
    person.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  console.log(' Displaying:', personsToShow)

  return (
    <div>
      <h2>Phonebook</h2>

      <Filter 
        searchTerm={searchTerm}
        handleSearchChange={handleSearchChange}
      />

      <h3>Add a new</h3>

      <PersonForm
        addPerson={addPerson}
        newName={newName}
        handleNameChange={handleNameChange}
        newNumber={newNumber}
        handleNumberChange={handleNumberChange}
      />

      <h3>Numbers</h3>

      <Persons 
        persons={personsToShow}
        handleDelete={deletePerson}
      />
    </div>
  )
}

export default App