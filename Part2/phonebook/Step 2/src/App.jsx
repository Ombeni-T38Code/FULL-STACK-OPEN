import { useState } from 'react'

const App = () => {
  // Stores list of people in the phonebook
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas' }
  ]) 

  // Stores the value typed in the input field
  const [newName, setNewName] = useState('')

  // Runs every time user types in the input field
  const handleNameChange = (event) => {
    console.log('Typing:', event.target.value) // logs current input
    setNewName(event.target.value) // updates state with typed value
  }

  // Runs when form is submitted
  const addPerson = (event) => {
    event.preventDefault() // prevents page reload

    console.log('Submit clicked') // logs form submission
    console.log('Name entered:', newName) // logs current input value

    // checks if the name already exists in the phonebook
    const nameExists = persons.some(
      person => person.name === newName
    )

    // if name exists, show warning and stop function
    if (nameExists) {
      console.log('Duplicate found:', newName) // logs duplicate detection
      alert(`${newName} is already added to phonebook`) // user warning
      return // stop execution here
    }

    // create new person object
    const personObject = {
      name: newName
    }

    console.log('Adding person:', personObject) // logs new entry

    // create updated array with new person added
    const updatedList = persons.concat(personObject)

    // update state with new list
    setPersons(updatedList)

    console.log('Updated phonebook:', updatedList) // logs updated list

    // clear input field after adding
    setNewName('')
  }

  return (
    <div>
      <h2>Phonebook</h2>

      {/* form for adding new names */}
      <form onSubmit={addPerson}>
        <div>
          name: 
          <input 
            value={newName} 
            onChange={handleNameChange} 
          />
        </div>

        {/* submit button */}
        <div>
          <button type="submit">add</button>
        </div>
      </form>

      <h2>Numbers</h2>

      {/* renders list of persons */}
      <div>
        {persons.map((person, index) => (
          <div key={index}>{person.name}</div>
        ))}
      </div>
    </div>
  )
}

export default App