import { useState } from 'react'

const App = () => {
  // Phonebook data (name + number)
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas', number: '123456' }
  ])

  // Input state for name
  const [newName, setNewName] = useState('')

  // Input state for number
  const [newNumber, setNewNumber] = useState('')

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

  // Add new person to phonebook
  const addPerson = (event) => {
    event.preventDefault()

    console.log('Submitting form...')
    console.log('Name:', newName)
    console.log('Number:', newNumber)

    // Check duplicates
    const nameExists = persons.some(
      person => person.name === newName
    )

    if (nameExists) {
      console.log('Duplicate found:', newName)
      alert(`${newName} is already added to phonebook`)
      return
    }

    // Create new entry
    const personObject = {
      name: newName,
      number: newNumber
    }

    console.log('Adding:', personObject)

    // Update state
    const updatedPersons = persons.concat(personObject)
    setPersons(updatedPersons)

    console.log('Updated list:', updatedPersons)

    // Reset inputs
    setNewName('')
    setNewNumber('')
  }

  return (
    <div>
      <h2>Phonebook</h2>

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

      {/* No ul/li version */}
      <div>
        {persons.map((person, index) => (
          <div key={index}>
            {person.name} {person.number}
          </div>
        ))}
      </div>
    </div>
  )
}

export default App