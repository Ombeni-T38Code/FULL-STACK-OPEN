import axios from 'axios'

const baseUrl = 'http://localhost:3008/persons'

// Get all persons
const getAll = () => {
  console.log(' GET all persons')
  return axios.get(baseUrl).then(response => response.data)
}

// Create new person
const create = (newObject) => {
  console.log(' POST new person:', newObject)
  return axios.post(baseUrl, newObject).then(response => response.data)
}

// Export as object
export default {
  getAll,
  create
}