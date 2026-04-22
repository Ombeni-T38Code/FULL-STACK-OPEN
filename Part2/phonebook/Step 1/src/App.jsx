import { useState } from 'react'

const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas' }
  ]) 
  const [newName, setNewName] = useState('')

  const handleNameChange = (event) => {
    console.log('Input changed:', event.target.value) // 👈 log input typing
    setNewName(event.target.value)
  }

  const addPerson = (event) => {
    event.preventDefault()

    console.log('Form submitted') // 👈 form submit triggered
    console.log('New name to add:', newName)

    const personObject = {
      name: newName
    }

    console.log('Adding person object:', personObject)

    setPersons(persons.concat(personObject))
    console.log('Updated persons list:', persons.concat(personObject))

    setNewName('')
  }

  return (
    <div>
      <h2>Phonebook</h2>

      <form onSubmit={addPerson}>
        <div>
          name: <input value={newName} onChange={handleNameChange} />
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>

      <div>debug: {newName}</div>

      <h2>Numbers</h2>
      <div>
        {persons.map((person, index) => (
          <div key={index}>{person.name}</div>
        ))}
      </div>
    </div>
  )
}

export default App