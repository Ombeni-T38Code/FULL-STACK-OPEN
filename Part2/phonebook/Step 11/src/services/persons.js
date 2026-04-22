import axios from 'axios'

const baseUrl = 'http://localhost:3011/persons'

const getAll = () => {
  console.log(' [GET] Fetching all persons...')
  return axios.get(baseUrl).then(res => {
    console.log(' [GET] Data:', res.data)
    return res.data
  })
}

const create = (newObject) => {
  console.log(' [POST] Creating:', newObject)
  return axios.post(baseUrl, newObject).then(res => {
    console.log(' [POST] Created:', res.data)
    return res.data
  })
}

const remove = (id) => {
  console.log(` [DELETE] Removing id: ${id}`)
  return axios.delete(`${baseUrl}/${id}`).then(res => {
    console.log(` [DELETE] Success for id: ${id}`)
    return res
  })
}

const update = (id, newObject) => {
  console.log(` [PUT] Updating id: ${id}`, newObject)
  return axios.put(`${baseUrl}/${id}`, newObject).then(res => {
    console.log(' [PUT] Updated:', res.data)
    return res.data
  })
}

export default {
  getAll,
  create,
  remove,
  update
}