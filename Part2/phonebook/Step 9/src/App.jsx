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

  // 🔄 Fetch data
  useEffect(() => {
    console.log(' App mounted → fetching data...')
    personService.getAll().then(data => {
      console.log(' Setting state with:', data)
      setPersons(data)
    })
  }, [])

  // ✏️ Handlers
  const handleNameChange = (e) => {
    console.log(' Name typing:', e.target.value)
    setNewName(e.target.value)
  }

  const handleNumberChange = (e) => {
    console.log(' Number typing:', e.target.value)
    setNewNumber(e.target.value)
  }

  const handleSearchChange = (e) => {
    console.log(' Search input:', e.target.value)
    setSearchTerm(e.target.value)
  }

  // ➕ Add person
  const addPerson = (event) => {
    event.preventDefault()

    console.log(' Submit clicked')
    console.log(' Name:', newName)
    console.log(' Number:', newNumber)

    const exists = persons.some(
      p => p.name.toLowerCase() === newName.toLowerCase()
    )

    if (exists) {
      console.warn(' Duplicate detected:', newName)
      alert(`${newName} is already added to phonebook`)
      return
    }

    const newPerson = {
      name: newName,
      number: newNumber,
      id: persons.length + 1
    }

    console.log(' Sending to backend:', newPerson)

    personService.create(newPerson).then(returned => {
      console.log(' Backend returned:', returned)

      const updated = persons.concat(returned)
      setPersons(updated)

      console.log(' Updated persons state:', updated)
    })

    setNewName('')
    setNewNumber('')
  }

  // 🗑️ Delete person
  const deletePerson = (id, name) => {
    console.log(' Delete button clicked for:', name)

    const confirmDelete = window.confirm(`Delete ${name}?`)
    console.log(' Confirm result:', confirmDelete)

    if (!confirmDelete) {
      console.log(' User cancelled deletion')
      return
    }

    personService
      .remove(id)
      .then(() => {
        console.log(` Deleted ${name} from backend`)

        const updated = persons.filter(p => p.id !== id)
        setPersons(updated)

        console.log(' Updated state after delete:', updated)
      })
      .catch(error => {
        console.error(' Delete failed:', error)
      })
  }

  // 🔍 Filter
  const personsToShow = persons.filter(person =>
    person.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  console.log(' Persons to display:', personsToShow)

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