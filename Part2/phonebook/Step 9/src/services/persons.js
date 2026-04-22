import axios from 'axios'

const baseUrl = 'http://localhost:3009/persons'

const getAll = () => {
  console.log(' [GET] Fetching all persons...')
  return axios.get(baseUrl).then(res => {
    console.log(' [GET] Data received:', res.data)
    return res.data
  })
}

const create = (newObject) => {
  console.log(' [POST] Sending:', newObject)
  return axios.post(baseUrl, newObject).then(res => {
    console.log(' [POST] Created:', res.data)
    return res.data
  })
}

const remove = (id) => {
  console.log(` [DELETE] Removing person with id: ${id}`)
  return axios.delete(`${baseUrl}/${id}`).then(res => {
    console.log(` [DELETE] Success for id: ${id}`)
    return res
  })
}

export default {
  getAll,
  create,
  remove
}