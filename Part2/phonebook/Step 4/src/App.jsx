import { useState } from 'react'

const App = () => {
  // Preloaded data (for testing search easily)
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas', number: '040-123456', id: 1 },
    { name: 'Ada Lovelace', number: '39-44-5323523', id: 2 },
    { name: 'Dan Abramov', number: '12-43-234345', id: 3 },
    { name: 'Mary Poppendieck', number: '39-23-6423122', id: 4 }
  ])

  // Form inputs
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')

  // Search input
  const [searchTerm, setSearchTerm] = useState('')

  // Handle name input
  const handleNameChange = (event) => {
    console.log('Typing name:', event.target.value)
    setNewName(event.target.value)
  }

  // Handle number input
  const handleNumberChange = (event) => {
    console.log('Typing number:', event.target.value)
    setNewNumber(event.target.value)
  }

  // Handle search input
  const handleSearchChange = (event) => {
    console.log('Searching:', event.target.value)
    setSearchTerm(event.target.value)
  }

  // Add new person
  const addPerson = (event) => {
    event.preventDefault()

    console.log('Submit clicked')

    const nameExists = persons.some(
      person => person.name.toLowerCase() === newName.toLowerCase()
    )

    if (nameExists) {
      alert(`${newName} is already added to phonebook`)
      return
    }

    const personObject = {
      name: newName,
      number: newNumber,
      id: persons.length + 1
    }

    console.log('Adding:', personObject)

    setPersons(persons.concat(personObject))
    setNewName('')
    setNewNumber('')
  }

  // Filtered list (case-insensitive)
  const personsToShow = persons.filter(person =>
    person.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div>
      <h2>Phonebook</h2>

      {/* 🔍 Search field */}
      <div>
        filter shown with: 
        <input value={searchTerm} onChange={handleSearchChange} />
      </div>

      <h2>Add a new</h2>

      {/* Form */}
      <form onSubmit={addPerson}>
        <div>
          name:
          <input value={newName} onChange={handleNameChange} />
        </div>

        <div>
          number:
          <input value={newNumber} onChange={handleNumberChange} />
        </div>

        <div>
          <button type="submit">add</button>
        </div>
      </form>

      <h2>Numbers</h2>

      {/* Filtered results */}
      <div>
        {personsToShow.map(person => (
          <div key={person.id}>
            {person.name} {person.number}
          </div>
        ))}
      </div>
    </div>
  )
}

export default App