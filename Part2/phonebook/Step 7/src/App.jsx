import React from 'react'
import { useState, useEffect } from 'react'
import axios from 'axios'

const baseUrl = 'http://localhost:3007/persons'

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
    console.log(' Fetching data from server...')

    axios
      .get(baseUrl)
      .then(response => {
        console.log(' Data received:', response.data)
        setPersons(response.data)
      })
      .catch(error => {
        console.error(' Error fetching data:', error)
      })
  }, [])

  const handleNameChange = (e) => {
    console.log(' Typing name:', e.target.value)
    setNewName(e.target.value)
  }

  const handleNumberChange = (e) => {
    console.log(' Typing number:', e.target.value)
    setNewNumber(e.target.value)
  }

  const handleSearchChange = (e) => {
    console.log(' Searching:', e.target.value)
    setSearchTerm(e.target.value)
  }

  // ✅ Save to backend
  const addPerson = (event) => {
    event.preventDefault()

    console.log(' Form submitted')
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
      id: persons.length + 1,
      name: newName,
      number: newNumber
    }

    console.log(' Sending to server:', newPerson)

    axios
      .post(baseUrl, newPerson)
      .then(response => {
        console.log(' Server response:', response.data)

        const updated = persons.concat(response.data)
        setPersons(updated)

        console.log(' Updated state:', updated)
      })
      .catch(error => {
        console.error(' Error saving:', error)
      })

    setNewName('')
    setNewNumber('')
  }

  // 🔍 Filter logic
  const personsToShow = persons.filter(person =>
    person.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  console.log(' Persons to show:', personsToShow)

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