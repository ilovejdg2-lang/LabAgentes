import axios from 'axios'

import { jwtDecode } from 'jwt-decode'



const baseURL = import.meta.env.DEV
  ? (import.meta.env.VITE_API_URL || 'http://localhost:5219')
  : ''



export const client = axios.create({

  baseURL,

  headers: {

    'Content-Type': 'application/json',

  },

})



export async function login({ username, password }) {

  const { data } = await client.post('/login', {

    username,

    password,

  })



  if (!data?.token) {

    throw new Error('Token no recibido desde el backend')

  }



  return data.token

}



export function decodeToken(token) {

  return jwtDecode(token)

}


