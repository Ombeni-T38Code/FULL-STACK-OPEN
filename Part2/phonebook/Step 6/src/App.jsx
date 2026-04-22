import React from 'react'
import { useState, useEffect } from 'react'
import axios from 'axios'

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

/* 👤 Single Person */
const Person = ({ person }) => (
  <div>
    {person.name} {person.number}
  </div>
)

/* 📋 List */
const Persons = ({ persons }) => (
  <div>
    {persons.map(person => (
      <Person key={person.id} person={person} />
    ))}
  </div>
)

/* 🧠 App */
const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [searchTerm, setSearchTerm] = useState('')

  // 🔥 Fetch from server
  useEffect(() => {
    console.log('Fetching data from server...')

    axios
      .get('http://localhost:3006/persons')
      .then(response => {
        console.log('Data received:', response.data)
        setPersons(response.data)
      })
      .catch(error => {
        console.error('Error fetching data:', error)
      })
  }, [])

  const handleNameChange = (e) => {
    console.log('Typing name:', e.target.value)
    setNewName(e.target.value)
  }

  const handleNumberChange = (e) => {
    console.log('Typing number:', e.target.value)
    setNewNumber(e.target.value)
  }

  const handleSearchChange = (e) => {
    console.log('Searching:', e.target.value)
    setSearchTerm(e.target.value)
  }

  // ✅ FIXED: always include unique id
  const addPerson = (event) => {
    event.preventDefault()

    console.log('Submitting form...')

    const exists = persons.some(
      p => p.name.toLowerCase() === newName.toLowerCase()
    )

    if (exists) {
      alert(`${newName} is already added to phonebook`)
      return
    }

    const newPerson = {
      name: newName,
      number: newNumber,
      id: Date.now().toString() // ✅ FIX for key warning
    }

    console.log('Adding:', newPerson)

    const updated = persons.concat(newPerson)
    setPersons(updated)

    console.log('Updated list:', updated)

    setNewName('')
    setNewNumber('')
  }

  // 🔍 Filter logic
  const personsToShow = persons.filter(person =>
    person.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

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

      <Persons persons={personsToShow} />
    </div>
  )
}

export default App