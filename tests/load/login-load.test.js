import http from 'k6/http'
import { check } from 'k6'

export const options = {
  vus: 1,
  duration: '1m',
  thresholds: {
    http_req_duration: ['p(95)<500'],
  },
}

export default function () {
  const payload = JSON.stringify({
    email: 'artur@gmail.com',
    password: 'Teste123!@#',
  })

  const params = {
    headers: {
      'Content-Type': 'application/json',
    },
  }

  const res = http.post('http://127.0.0.1:3333/login', payload, params)

  check(res, {
    'status is 200': (r) => r.status === 200,
  })
}
